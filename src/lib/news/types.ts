export type NewsArticle = {
  id: string;
  title: string;
  summary?: string;
  url: string;
  sourceId: string;
  sourceName: string;
  category?: string;
  publishedAt: string;
  imageUrl?: string;
};

export type NewsSourceInfo = {
  id: string;
  name: string;
  categories?: string[];
};

export type NewsFilters = {
  q?: string;
  source?: string;
  category?: string;
  from?: string;
  to?: string;
};

export type NewsResponse = {
  articles: NewsArticle[];
  cachedAt: string | null;
  sources: NewsSourceInfo[];
};

export type SearchResponse = {
  articles: NewsArticle[];
  query: string;
  cachedAt: string | null;
  total: number;
};
