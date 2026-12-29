import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {
  DEFAULT_SITE_CONTENT,
  SiteContent,
  deepMergeContent,
} from "@/lib/siteContentSchema";
import { deletePrivateResume } from "@/lib/resumeStorage";
import { ensureNeonSchema, getSql, isDatabaseConfigured } from "@/lib/db";

const DATA_DIR =
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
    ? path.join(os.tmpdir(), "evion-data")
    : path.join(process.cwd(), "data");
const CONTENT_FILE = path.join(DATA_DIR, "site-content.json");
const SUBMISSIONS_FILE = path.join(DATA_DIR, "submissions.json");

export type SubmissionType = "partner" | "land" | "contact" | "host_modal" | "career";
export type SubmissionStatus = "new" | "contacted" | "qualified" | "archived";

export interface SubmissionRecord {
  id: string;
  type: SubmissionType;
  name: string;
  phone: string;
  email?: string;
  location?: string;
  summary: string;
  details: Record<string, unknown>;
  status: SubmissionStatus;
  notes?: string;
  createdAt: string;
  updatedAt?: string;
}

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function getSiteContent(): Promise<SiteContent> {
  if (isDatabaseConfigured()) {
    try {
      await ensureNeonSchema();
      const sql = getSql();
      const rows = (await sql`
        SELECT content FROM evion_site_content WHERE id = 'default' LIMIT 1
      `) as Array<{ content: Partial<SiteContent> }>;
      if (rows.length > 0 && rows[0]?.content) {
        return deepMergeContent(DEFAULT_SITE_CONTENT, rows[0].content);
      }
      return DEFAULT_SITE_CONTENT;
    } catch (err) {
      console.error("Neon getSiteContent error:", err);
      return DEFAULT_SITE_CONTENT;
    }
  }

  try {
    const raw = await fs.readFile(CONTENT_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<SiteContent>;
    return deepMergeContent(DEFAULT_SITE_CONTENT, parsed);
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

export async function saveSiteContent(nextContent: Partial<SiteContent>): Promise<SiteContent> {
  const current = await getSiteContent();
  const merged = deepMergeContent(DEFAULT_SITE_CONTENT, deepMergeContent(current, nextContent));
  merged.updatedAt = new Date().toISOString();

  if (isDatabaseConfigured()) {
    await ensureNeonSchema();
    const sql = getSql();
    await sql`
      INSERT INTO evion_site_content (id, content, updated_at)
      VALUES ('default', ${JSON.stringify(merged)}::jsonb, NOW())
      ON CONFLICT (id) DO UPDATE
      SET content = EXCLUDED.content, updated_at = NOW()
    `;
    return merged;
  }

  await ensureDataDir();
  const tmpFile = `${CONTENT_FILE}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(merged, null, 2), "utf8");
  await fs.rename(tmpFile, CONTENT_FILE);
  return merged;
}

export async function resetSiteContent(): Promise<SiteContent> {
  const fresh: SiteContent = {
    ...DEFAULT_SITE_CONTENT,
    updatedAt: new Date().toISOString(),
  };

  if (isDatabaseConfigured()) {
    await ensureNeonSchema();
    const sql = getSql();
    await sql`
      INSERT INTO evion_site_content (id, content, updated_at)
      VALUES ('default', ${JSON.stringify(fresh)}::jsonb, NOW())
      ON CONFLICT (id) DO UPDATE
      SET content = EXCLUDED.content, updated_at = NOW()
    `;
    return fresh;
  }

  await ensureDataDir();
  const tmpFile = `${CONTENT_FILE}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(fresh, null, 2), "utf8");
  await fs.rename(tmpFile, CONTENT_FILE);
  return fresh;
}

interface SubmissionRow {
  id: string;
  type: SubmissionType;
  name: string;
  phone: string;
  email: string | null;
  location: string | null;
  summary: string;
  details: Record<string, unknown> | null;
  status: SubmissionStatus;
  notes: string | null;
  created_at: string | Date;
  updated_at: string | Date | null;
}

function rowToSubmission(row: SubmissionRow): SubmissionRecord {
  return {
    id: row.id,
    type: row.type,
    name: row.name,
    phone: row.phone,
    ...(row.email ? { email: row.email } : {}),
    ...(row.location ? { location: row.location } : {}),
    summary: row.summary,
    details: row.details || {},
    status: row.status,
    ...(row.notes ? { notes: row.notes } : {}),
    createdAt: new Date(row.created_at).toISOString(),
    ...(row.updated_at ? { updatedAt: new Date(row.updated_at).toISOString() } : {}),
  };
}

export async function getSubmissions(): Promise<SubmissionRecord[]> {
  if (isDatabaseConfigured()) {
    try {
      await ensureNeonSchema();
      const sql = getSql();
      const rows = (await sql`
        SELECT id, type, name, phone, email, location, summary, details, status, notes, created_at, updated_at
        FROM evion_submissions
        ORDER BY created_at DESC
        LIMIT 500
      `) as SubmissionRow[];
      return rows.map(rowToSubmission);
    } catch (err) {
      console.error("Neon getSubmissions error:", err);
      return [];
    }
  }

  try {
    const raw = await fs.readFile(SUBMISSIONS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SubmissionRecord[]) : [];
  } catch {
    return [];
  }
}

async function writeSubmissions(items: SubmissionRecord[]): Promise<void> {
  await ensureDataDir();
  const tmpFile = `${SUBMISSIONS_FILE}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(items, null, 2), "utf8");
  await fs.rename(tmpFile, SUBMISSIONS_FILE);
}

export async function addSubmission(
  input: Omit<SubmissionRecord, "id" | "status" | "createdAt">
): Promise<SubmissionRecord> {
  const record: SubmissionRecord = {
    id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    status: "new",
    createdAt: new Date().toISOString(),
    ...input,
  };

  if (isDatabaseConfigured()) {
    await ensureNeonSchema();
    const sql = getSql();
    await sql`
      INSERT INTO evion_submissions (
        id, type, name, phone, email, location, summary, details, status, notes, created_at
      ) VALUES (
        ${record.id},
        ${record.type},
        ${record.name},
        ${record.phone},
        ${record.email ?? null},
        ${record.location ?? null},
        ${record.summary},
        ${JSON.stringify(record.details || {})}::jsonb,
        ${record.status},
        ${record.notes ?? null},
        ${record.createdAt}::timestamptz
      )
    `;
    return record;
  }

  const existing = await getSubmissions();
  await writeSubmissions([record, ...existing].slice(0, 500));
  return record;
}

export async function updateSubmission(
  id: string,
  patch: Partial<Pick<SubmissionRecord, "status" | "notes">>
): Promise<SubmissionRecord | null> {
  if (isDatabaseConfigured()) {
    await ensureNeonSchema();
    const sql = getSql();
    const existingRows = (await sql`
      SELECT id, type, name, phone, email, location, summary, details, status, notes, created_at, updated_at
      FROM evion_submissions WHERE id = ${id} LIMIT 1
    `) as SubmissionRow[];
    if (existingRows.length === 0) return null;
    const current = rowToSubmission(existingRows[0]);
    const nextStatus = patch.status ?? current.status;
    const nextNotes = patch.notes !== undefined ? patch.notes : (current.notes ?? null);
    const updatedRows = (await sql`
      UPDATE evion_submissions
      SET status = ${nextStatus}, notes = ${nextNotes}, updated_at = NOW()
      WHERE id = ${id}
      RETURNING id, type, name, phone, email, location, summary, details, status, notes, created_at, updated_at
    `) as SubmissionRow[];
    return updatedRows.length > 0 ? rowToSubmission(updatedRows[0]) : null;
  }

  const existing = await getSubmissions();
  const idx = existing.findIndex((item) => item.id === id);
  if (idx === -1) return null;
  const updated: SubmissionRecord = {
    ...existing[idx],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  existing[idx] = updated;
  await writeSubmissions(existing);
  return updated;
}

export async function deleteSubmission(id: string): Promise<boolean> {
  if (isDatabaseConfigured()) {
    await ensureNeonSchema();
    const sql = getSql();
    const rows = (await sql`
      DELETE FROM evion_submissions WHERE id = ${id}
      RETURNING details
    `) as Array<{ details: Record<string, unknown> | null }>;
    if (rows.length === 0) return false;
    const resumeId = rows[0]?.details?.resumeStoredId;
    if (typeof resumeId === "string") {
      await deletePrivateResume(resumeId);
    }
    return true;
  }

  const existing = await getSubmissions();
  const target = existing.find((item) => item.id === id);
  if (!target) return false;
  const filtered = existing.filter((item) => item.id !== id);
  await writeSubmissions(filtered);
  if (typeof target.details?.resumeStoredId === "string") {
    await deletePrivateResume(target.details.resumeStoredId);
  }
  return true;
}
