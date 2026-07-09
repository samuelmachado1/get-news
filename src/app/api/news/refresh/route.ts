import { NextResponse } from "next/server";
import { fetchAllArticles } from "@/lib/news/aggregator";

export async function POST() {
  const { articles } = await fetchAllArticles(true);
  return NextResponse.json({ count: articles.length });
}
