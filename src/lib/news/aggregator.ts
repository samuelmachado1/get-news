import type { NewsArticle } from "./types";
import { newsCache } from "./cache";
import { getEnabledSources } from "./registry";

type AggregatedResult = {
  articles: NewsArticle[];
  cachedAt: string | null;
};

export async function fetchAllArticles(
  forceRefresh = false
): Promise<AggregatedResult> {
  if (!forceRefresh) {
    const cached = newsCache.get<NewsArticle[]>();
    if (cached) {
      return { articles: cached, cachedAt: newsCache.getCachedAt() };
    }
  } else {
    newsCache.clear();
  }

  const sources = getEnabledSources();
  const results = await Promise.all(sources.map((s) => s.fetchArticles()));
  const allArticles = results.flat();

  const seen = new Set<string>();
  const deduped = allArticles.filter((article) => {
    if (seen.has(article.url)) return false;
    seen.add(article.url);
    return true;
  });

  const sorted = deduped.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  newsCache.set(sorted);

  return { articles: sorted, cachedAt: newsCache.getCachedAt() };
}
