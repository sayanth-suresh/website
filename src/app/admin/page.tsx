import fs from "node:fs/promises";
import path from "node:path";
import React from "react";
import { getAdminSession } from "@/lib/adminAuth";
import { getSiteContent, getSubmissions } from "@/lib/contentStore";
import AdminPortalClient from "@/components/admin/AdminPortalClient";

export const dynamic = "force-dynamic";

const ALLOWED_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp", ".svg"]);

async function listAssets(dir: string, prefix: string): Promise<string[]> {
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    return entries
      .filter((e) => e.isFile() && ALLOWED_EXTS.has(path.extname(e.name).toLowerCase()))
      .map((e) => `${prefix}/${e.name}`)
      .sort();
  } catch {
    return [];
  }
}

export default async function AdminPage() {
  const session = await getAdminSession();

  if (!session) {
    return <AdminPortalClient authenticated={false} />;
  }

  const [content, submissions, uploads, images] = await Promise.all([
    getSiteContent(),
    getSubmissions(),
    listAssets(path.join(process.cwd(), "public", "uploads"), "/uploads"),
    listAssets(path.join(process.cwd(), "public", "images"), "/images"),
  ]);

  return (
    <AdminPortalClient
      authenticated={true}
      username={session.username}
      initialContent={content}
      initialSubmissions={submissions}
      initialAssets={[...uploads, ...images]}
    />
  );
}
