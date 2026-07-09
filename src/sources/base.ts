import type { NewsArticle } from "@/lib/news/types";
export interface NewsSource {
  id: string; name: string; categories?: string[];
  fetchArticles(): Promise<NewsArticle[]>;
}