import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { logSecurityEvent } from "@/lib/securityLog";

const UPLOAD_DIR = path.resolve(process.cwd(), "public", "uploads");
const IMAGES_DIR = path.resolve(process.cwd(), "public", "images");
const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
const ALLOWED_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp"]);
const LISTABLE_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp", ".svg"]);

function detectImageType(buf: Buffer): ".png" | ".jpg" | ".webp" | null {
  if (buf.length < 12) return null;
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return ".png";
  }
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return ".jpg";
  }
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return ".webp";
  }
  return null;
}

async function listImagesInDir(dir: string, prefix: string): Promise<string[]> {
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    return entries
      .filter((e) => e.isFile() && LISTABLE_EXTS.has(path.extname(e.name).toLowerCase()))
      .map((e) => `${prefix}/${e.name}`)
      .sort();
  } catch {
    return [];
  }
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [uploads, images] = await Promise.all([
    listImagesInDir(UPLOAD_DIR, "/uploads"),
    listImagesInDir(IMAGES_DIR, "/images"),
  ]);

  return NextResponse.json({
    uploads,
    images,
  });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }
    if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
      logSecurityEvent("upload_rejected", { reason: "size", bytes: file.size });
      return NextResponse.json(
        { error: "Image must be between 1 byte and 8 MB." },
        { status: 400 }
      );
    }

    const rawExt = path.extname(file.name).toLowerCase();
    if (!ALLOWED_EXTS.has(rawExt)) {
      logSecurityEvent("upload_rejected", { reason: "ext", ext: rawExt });
      return NextResponse.json(
        { error: "Only PNG, JPG, JPEG, and WEBP raster images are allowed." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const detectedExt = detectImageType(buffer);
    if (!detectedExt) {
      logSecurityEvent("upload_rejected", { reason: "magic_bytes" });
      return NextResponse.json(
        { error: "File signature does not match a valid PNG, JPEG, or WEBP image." },
        { status: 400 }
      );
    }

    const base = path
      .basename(file.name, rawExt)
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 48);
    const filename = `${base || "evion-asset"}-${Date.now()}${detectedExt}`;
    const targetPath = path.resolve(UPLOAD_DIR, filename);
    if (!targetPath.startsWith(`${UPLOAD_DIR}${path.sep}`)) {
      return NextResponse.json({ error: "Invalid destination path." }, { status: 400 });
    }

    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    await fs.writeFile(targetPath, buffer);

    return NextResponse.json({
      url: `/uploads/${filename}`,
      filename,
    });
  } catch {
    return NextResponse.json({ error: "Upload failed." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const fileParam = req.nextUrl.searchParams.get("file") || "";
  if (!fileParam.startsWith("/uploads/")) {
    return NextResponse.json(
      { error: "Only uploaded files under /uploads/ can be deleted." },
      { status: 400 }
    );
  }

  const rawName = fileParam.slice("/uploads/".length);
  const cleanName = path.basename(fileParam);
  const ext = path.extname(cleanName).toLowerCase();
  if (
    !rawName ||
    rawName !== cleanName ||
    fileParam.includes("..") ||
    fileParam.includes("\\") ||
    !ALLOWED_EXTS.has(ext)
  ) {
    return NextResponse.json({ error: "Invalid upload filename." }, { status: 400 });
  }

  const targetPath = path.resolve(UPLOAD_DIR, cleanName);
  if (!targetPath.startsWith(`${UPLOAD_DIR}${path.sep}`)) {
    return NextResponse.json({ error: "Forbidden path traversal." }, { status: 403 });
  }

  try {
    await fs.unlink(targetPath);
    logSecurityEvent("upload_deleted", { file: cleanName, user: session.username });
    return NextResponse.json({ ok: true, deleted: `/uploads/${cleanName}` });
  } catch {
    return NextResponse.json({ error: "Uploaded file not found." }, { status: 404 });
  }
}
