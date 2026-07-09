type CacheEntry<T> = { data: T; expiresAt: number; };
class NewsCache {
  private entry: CacheEntry<unknown> | null = null;
  private cachedAt: string | null = null;
  private getTtl(): number {
    const env = process.env.NEWS_CACHE_TTL_MS;
    if (env) { const parsed = Number(env); if (!Number.isNaN(parsed) && parsed > 0) return parsed; }
    return 900000;
  }
  get<T>(): T | null {
    if (!this.entry) return null;
    if (Date.now() > this.entry.expiresAt) { this.clear(); return null; }
    return this.entry.data as T;
  }
  set<T>(data: T): void {
    this.entry = { data, expiresAt: Date.now() + this.getTtl() };
    this.cachedAt = new Date().toISOString();
  }
  clear(): void { this.entry = null; this.cachedAt = null; }
  getCachedAt(): string | null { return this.cachedAt; }
}
export const newsCache = new NewsCache();