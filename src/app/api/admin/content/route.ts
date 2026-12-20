import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import {
  getSiteContent,
  resetSiteContent,
  saveSiteContent,
} from "@/lib/contentStore";
import { SiteContent } from "@/lib/siteContentSchema";

const MAX_CONTENT_BYTES = 512 * 1024; // 512 KB cap

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const content = await getSiteContent();
  return NextResponse.json(content, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const rawText = await req.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_CONTENT_BYTES) {
      return NextResponse.json(
        { error: "Content payload exceeds 512 KB limit." },
        { status: 413 }
      );
    }
    const body = JSON.parse(rawText) as Partial<SiteContent>;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ error: "Invalid content payload." }, { status: 400 });
    }
    const saved = await saveSiteContent(body);
    return NextResponse.json(saved);
  } catch {
    return NextResponse.json({ error: "Failed to save site content." }, { status: 400 });
  }
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as { action?: string };
    if (body?.action === "reset") {
      const fresh = await resetSiteContent();
      return NextResponse.json(fresh);
    }
    return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Failed to process action." }, { status: 400 });
  }
}
