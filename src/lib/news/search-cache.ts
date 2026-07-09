import type { NewsArticle } from "@/lib/news/types";

type CacheEntry = {
  data: NewsArticle[];
  expiresAt: number;
  cachedAt: string;
};

function normalizeQuery(query: string): string {
  return query.trim().toLowerCase();
}

class SearchCache {
  private entries = new Map<string, CacheEntry>();

  private getTtl(): number {
    const env = process.env.NEWS_CACHE_TTL_MS;
    if (env) {
      const parsed = Number(env);
      if (!Number.isNaN(parsed) && parsed > 0) return parsed;
    }
    return 900000;
  }

  get(query: string): NewsArticle[] | null {
    const key = normalizeQuery(query);
    const entry = this.entries.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      this.entries.delete(key);
      return null;
    }
    return entry.data;
  }

  set(query: string, articles: NewsArticle[]): void {
    const key = normalizeQuery(query);
    this.entries.set(key, {
      data: articles,
      expiresAt: Date.now() + this.getTtl(),
      cachedAt: new Date().toISOString(),
    });
  }

  clear(query?: string): void {
    if (query === undefined) {
      this.entries.clear();
      return;
    }
    this.entries.delete(normalizeQuery(query));
  }

  getCachedAt(query: string): string | null {
    const key = normalizeQuery(query);
    const entry = this.entries.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      this.entries.delete(key);
      return null;
    }
    return entry.cachedAt;
  }
}

export const searchCache = new SearchCache();
