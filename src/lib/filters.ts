import type { NewsArticle, NewsFilters } from "@/lib/news/types";

export function filterArticles(
  articles: NewsArticle[],
  filters: NewsFilters
): NewsArticle[] {
  let result = articles;

  if (filters.q) {
    const q = filters.q.toLowerCase();
    result = result.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        (a.summary?.toLowerCase().includes(q) ?? false)
    );
  }

  if (filters.source) {
    const sources = filters.source.split(",").map((s) => s.trim());
    result = result.filter((a) => sources.includes(a.sourceId));
  }

  if (filters.category) {
    result = result.filter((a) => a.category === filters.category);
  }

  if (filters.from) {
    const from = new Date(filters.from).getTime();
    result = result.filter(
      (a) => new Date(a.publishedAt).getTime() >= from
    );
  }

  if (filters.to) {
    const to = new Date(filters.to).getTime();
    result = result.filter((a) => new Date(a.publishedAt).getTime() <= to);
  }

  return result;
}
