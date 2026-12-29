import crypto from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { ensureNeonSchema, getSql, isDatabaseConfigured } from "@/lib/db";

const BASE_DATA_DIR =
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
    ? path.join(os.tmpdir(), "evion-data")
    : path.resolve(process.cwd(), "data");

export const RESUME_DIR = path.join(BASE_DATA_DIR, "resumes");
export const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_RESUME_EXTS = new Set([".pdf", ".doc", ".docx"]);
export const SAFE_STORED_ID_RE = /^res_\d+_[a-f0-9]{12}\.(pdf|doc|docx)$/;

const MIME_BY_EXT: Record<string, string> = {
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

/**
 * Validate resume magic bytes against the claimed extension to block spoofed executables or HTML/SVG.
 */
export function validateResumeMagicBytes(buf: Buffer, ext: string): boolean {
  if (buf.length < 8) return false;
  if (ext === ".pdf") {
    return buf.subarray(0, 5).toString("ascii") === "%PDF-";
  }
  if (ext === ".doc") {
    return (
      buf[0] === 0xd0 &&
      buf[1] === 0xcf &&
      buf[2] === 0x11 &&
      buf[3] === 0xe0 &&
      buf[4] === 0xa1 &&
      buf[5] === 0xb1 &&
      buf[6] === 0x1a &&
      buf[7] === 0xe1
    );
  }
  if (ext === ".docx") {
    const isZipLocal =
      buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04;
    const isZipEmpty =
      buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x05 && buf[3] === 0x06;
    return isZipLocal || isZipEmpty;
  }
  return false;
}

export function getResumeMimeType(storedId: string): string {
  const ext = path.extname(storedId).toLowerCase();
  return MIME_BY_EXT[ext] || "application/octet-stream";
}

function resolveSafeResumePath(storedId: string): string | null {
  const cleanId = path.basename(storedId);
  if (!SAFE_STORED_ID_RE.test(cleanId)) return null;
  const resolved = path.resolve(RESUME_DIR, cleanId);
  if (!resolved.startsWith(RESUME_DIR + path.sep)) return null;
  return resolved;
}

export interface StoredResumeInfo {
  storedId: string;
  originalName: string;
  sizeBytes: number;
}

export async function savePrivateResume(file: File): Promise<StoredResumeInfo> {
  if (file.size <= 0 || file.size > MAX_RESUME_BYTES) {
    throw new Error("Resume must be between 1 byte and 5 MB.");
  }

  const rawExt = path.extname(file.name).toLowerCase();
  if (!ALLOWED_RESUME_EXTS.has(rawExt)) {
    throw new Error("Only PDF, DOC, and DOCX resume files are allowed.");
  }

  const buf = Buffer.from(await file.arrayBuffer());
  if (!validateResumeMagicBytes(buf, rawExt)) {
    throw new Error("Resume file content does not match PDF, DOC, or DOCX format.");
  }

  const storedId = `res_${Date.now()}_${crypto.randomBytes(6).toString("hex")}${rawExt}`;
  const safeOriginalName =
    path.basename(file.name).replace(/[^a-zA-Z0-9._ -]/g, "_").slice(0, 120) ||
    `resume${rawExt}`;
  const mime = getResumeMimeType(storedId);

  if (isDatabaseConfigured()) {
    await ensureNeonSchema();
    const sql = getSql();
    const hexData = `\\x${buf.toString("hex")}`;
    await sql`
      INSERT INTO evion_resumes (stored_id, original_name, mime, size_bytes, data)
      VALUES (${storedId}, ${safeOriginalName}, ${mime}, ${buf.length}, ${hexData}::bytea)
    `;
    return {
      storedId,
      originalName: safeOriginalName,
      sizeBytes: buf.length,
    };
  }

  await fs.mkdir(RESUME_DIR, { recursive: true });
  const targetPath = resolveSafeResumePath(storedId);
  if (!targetPath) {
    throw new Error("Invalid resume storage path.");
  }

  await fs.writeFile(targetPath, buf);
  return {
    storedId,
    originalName: safeOriginalName,
    sizeBytes: buf.length,
  };
}

export async function readPrivateResume(storedId: string): Promise<{ buffer: Buffer; mime: string; safeName: string } | null> {
  const cleanId = path.basename(storedId);
  if (!SAFE_STORED_ID_RE.test(cleanId)) return null;

  if (isDatabaseConfigured()) {
    try {
      await ensureNeonSchema();
      const sql = getSql();
      const rows = (await sql`
        SELECT encode(data, 'base64') AS b64, mime, original_name
        FROM evion_resumes
        WHERE stored_id = ${cleanId}
        LIMIT 1
      `) as Array<{ b64: string; mime: string; original_name: string }>;
      if (rows.length === 0 || !rows[0]?.b64) return null;
      return {
        buffer: Buffer.from(rows[0].b64, "base64"),
        mime: rows[0].mime || getResumeMimeType(cleanId),
        safeName: rows[0].original_name || cleanId,
      };
    } catch {
      return null;
    }
  }

  const targetPath = resolveSafeResumePath(storedId);
  if (!targetPath) return null;
  try {
    const buffer = await fs.readFile(targetPath);
    return {
      buffer,
      mime: getResumeMimeType(cleanId),
      safeName: cleanId,
    };
  } catch {
    return null;
  }
}

export async function deletePrivateResume(storedId: string): Promise<void> {
  const cleanId = path.basename(storedId);
  if (!SAFE_STORED_ID_RE.test(cleanId)) return;

  if (isDatabaseConfigured()) {
    try {
      await ensureNeonSchema();
      const sql = getSql();
      await sql`DELETE FROM evion_resumes WHERE stored_id = ${cleanId}`;
    } catch {
      // Ignore cleanup errors
    }
    return;
  }

  const targetPath = resolveSafeResumePath(storedId);
  if (!targetPath) return;
  try {
    await fs.unlink(targetPath);
  } catch {
    // Ignore already removed files
  }
}
