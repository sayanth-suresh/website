import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { readPrivateResume } from "@/lib/resumeStorage";

export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const storedId = req.nextUrl.searchParams.get("id") || "";
  const requestedName = req.nextUrl.searchParams.get("name") || "";
  const result = await readPrivateResume(storedId);
  if (!result) {
    return NextResponse.json({ error: "Resume not found." }, { status: 404 });
  }

  const downloadName =
    path
      .basename(requestedName || result.safeName)
      .replace(/[^a-zA-Z0-9._ -]/g, "_")
      .slice(0, 120) || result.safeName;

  return new NextResponse(new Uint8Array(result.buffer), {
    status: 200,
    headers: {
      "Content-Type": result.mime,
      "Content-Disposition": `attachment; filename="${downloadName}"`,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-store",
    },
  });
}
