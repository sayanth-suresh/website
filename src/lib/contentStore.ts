import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {
  DEFAULT_SITE_CONTENT,
  SiteContent,
  deepMergeContent,
} from "@/lib/siteContentSchema";
import { deletePrivateResume } from "@/lib/resumeStorage";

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
  try {
    const raw = await fs.readFile(CONTENT_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<SiteContent>;
    return deepMergeContent(DEFAULT_SITE_CONTENT, parsed);
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

export async function saveSiteContent(nextContent: Partial<SiteContent>): Promise<SiteContent> {
  await ensureDataDir();
  const current = await getSiteContent();
  const merged = deepMergeContent(DEFAULT_SITE_CONTENT, deepMergeContent(current, nextContent));
  merged.updatedAt = new Date().toISOString();
  const tmpFile = `${CONTENT_FILE}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(merged, null, 2), "utf8");
  await fs.rename(tmpFile, CONTENT_FILE);
  return merged;
}

export async function resetSiteContent(): Promise<SiteContent> {
  await ensureDataDir();
  const fresh: SiteContent = {
    ...DEFAULT_SITE_CONTENT,
    updatedAt: new Date().toISOString(),
  };
  const tmpFile = `${CONTENT_FILE}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(fresh, null, 2), "utf8");
  await fs.rename(tmpFile, CONTENT_FILE);
  return fresh;
}

export async function getSubmissions(): Promise<SubmissionRecord[]> {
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
  const existing = await getSubmissions();
  const record: SubmissionRecord = {
    id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    status: "new",
    createdAt: new Date().toISOString(),
    ...input,
  };
  await writeSubmissions([record, ...existing].slice(0, 500));
  return record;
}

export async function updateSubmission(
  id: string,
  patch: Partial<Pick<SubmissionRecord, "status" | "notes">>
): Promise<SubmissionRecord | null> {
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
  const existing = await getSubmissions();
  const target = existing.find((item) => item.id === id);
  if (!target) return false;
  const filtered = existing.filter((item) => item.id !== id);
  await writeSubmissions(filtered);
  const storedId = target.details?.resumeStoredId;
  if (typeof storedId === "string") {
    await deletePrivateResume(storedId);
  }
  return true;
}
