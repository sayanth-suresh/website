import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import {
  SubmissionStatus,
  deleteSubmission,
  getSubmissions,
  updateSubmission,
} from "@/lib/contentStore";

const ALLOWED_STATUSES: SubmissionStatus[] = [
  "new",
  "contacted",
  "qualified",
  "archived",
];

export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const all = await getSubmissions();
  const pageParam = Number(req.nextUrl.searchParams.get("page") || "1");
  const limitParam = Number(req.nextUrl.searchParams.get("limit") || "100");
  const limit = Number.isFinite(limitParam) ? Math.min(200, Math.max(1, limitParam)) : 100;
  const total = all.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const page = Number.isFinite(pageParam) ? Math.min(totalPages, Math.max(1, pageParam)) : 1;
  const start = (page - 1) * limit;

  return NextResponse.json(
    {
      submissions: all.slice(start, start + limit),
      total,
      page,
      totalPages,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      id?: string;
      status?: SubmissionStatus;
      notes?: string;
    };
    if (!body?.id || typeof body.id !== "string") {
      return NextResponse.json({ error: "Missing submission id." }, { status: 400 });
    }
    const patch: { status?: SubmissionStatus; notes?: string } = {};
    if (body.status && ALLOWED_STATUSES.includes(body.status)) {
      patch.status = body.status;
    }
    if (typeof body.notes === "string") {
      patch.notes = body.notes.slice(0, 1000);
    }
    const updated = await updateSubmission(body.id, patch);
    if (!updated) {
      return NextResponse.json({ error: "Submission not found." }, { status: 404 });
    }
    return NextResponse.json({ submission: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update submission." }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing submission id." }, { status: 400 });
  }
  const deleted = await deleteSubmission(id);
  if (!deleted) {
    return NextResponse.json({ error: "Submission not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
