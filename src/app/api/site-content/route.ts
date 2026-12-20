import { NextResponse } from "next/server";
import { getSiteContent } from "@/lib/contentStore";

export const dynamic = "force-dynamic";

export async function GET() {
  const content = await getSiteContent();
  return NextResponse.json(content, {
    headers: {
      "Cache-Control": "no-store, must-revalidate",
    },
  });
}
