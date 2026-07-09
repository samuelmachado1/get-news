import { NextResponse } from "next/server";
import { getSourceInfos } from "@/lib/news/registry";

export async function GET() {
  return NextResponse.json({ sources: getSourceInfos() });
}
