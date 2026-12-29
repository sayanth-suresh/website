import { neon } from "@neondatabase/serverless";

function getDatabaseUrl(): string | undefined {
  const raw = process.env.DATABASE_URL || process.env.NEON_DATABASE_URL;
  const trimmed = raw?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : undefined;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(getDatabaseUrl());
}

export function getSql() {
  const url = getDatabaseUrl();
  if (!url) {
    throw new Error("DATABASE_URL or NEON_DATABASE_URL is not configured.");
  }
  return neon(url);
}

let schemaInitPromise: Promise<void> | null = null;

/**
 * Ensures the Neon Postgres tables exist before any read/write.
 * Safe to call concurrently; runs once per server/serverless instance.
 */
export async function ensureNeonSchema(): Promise<void> {
  if (!isDatabaseConfigured()) return;
  if (!schemaInitPromise) {
    schemaInitPromise = (async () => {
      const sql = getSql();
      await sql`
        CREATE TABLE IF NOT EXISTS evion_site_content (
          id TEXT PRIMARY KEY,
          content JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS evion_submissions (
          id TEXT PRIMARY KEY,
          type TEXT NOT NULL,
          name TEXT NOT NULL,
          phone TEXT NOT NULL,
          email TEXT,
          location TEXT,
          summary TEXT NOT NULL,
          details JSONB NOT NULL DEFAULT '{}'::jsonb,
          status TEXT NOT NULL DEFAULT 'new',
          notes TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS evion_resumes (
          stored_id TEXT PRIMARY KEY,
          original_name TEXT NOT NULL,
          mime TEXT NOT NULL,
          size_bytes INTEGER NOT NULL,
          data BYTEA NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
    })().catch((err) => {
      schemaInitPromise = null;
      throw err;
    });
  }
  return schemaInitPromise;
}
