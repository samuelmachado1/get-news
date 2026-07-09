import { NextRequest, NextResponse } from "next/server";
import { searchGoogleNews } from "@/sources/google-news";
import { searchCache } from "@/lib/news/search-cache";
import { filterArticles } from "@/lib/filters";
import type { NewsFilters, SearchResponse } from "@/lib/news/types";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const q = searchParams.get("q")?.trim();

  if (!q) {
    return NextResponse.json({ error: "Missing required parameter: q" }, { status: 400 });
  }

  const refresh = searchParams.get("refresh") === "true";
  if (refresh) {
    searchCache.clear(q);
  }

  let articles = searchCache.get(q);
  let cachedAt = searchCache.getCachedAt(q);

  if (!articles) {
    articles = await searchGoogleNews(q);
    searchCache.set(q, articles);
    cachedAt = searchCache.getCachedAt(q);
  }

  const filters: NewsFilters = {
    from: searchParams.get("from") ?? undefined,
    to: searchParams.get("to") ?? undefined,
  };

  const filtered = filterArticles(articles, filters);

  const response: SearchResponse = {
    articles: filtered,
    query: q,
    cachedAt,
    total: filtered.length,
  };

  return NextResponse.json(response);
}
