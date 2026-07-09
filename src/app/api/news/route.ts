import { NextRequest, NextResponse } from "next/server";
import { fetchAllArticles } from "@/lib/news/aggregator";
import { filterArticles } from "@/lib/filters";
import { getSourceInfos } from "@/lib/news/registry";
import type { NewsFilters } from "@/lib/news/types";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const filters: NewsFilters = {
    q: searchParams.get("q") ?? undefined,
    source: searchParams.get("source") ?? undefined,
    category: searchParams.get("category") ?? undefined,
    from: searchParams.get("from") ?? undefined,
    to: searchParams.get("to") ?? undefined,
  };

  const { articles, cachedAt } = await fetchAllArticles();
  const filtered = filterArticles(articles, filters);

  return NextResponse.json({
    articles: filtered,
    cachedAt,
    sources: getSourceInfos(),
  });
}
