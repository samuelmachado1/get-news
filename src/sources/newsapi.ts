import { createHash } from "crypto";
import type { NewsArticle } from "@/lib/news/types";
import type { NewsSource } from "./base";

function stableId(sourceId: string, url: string): string {
  const hash = createHash("sha256").update(url).digest("hex").slice(0, 16);
  return `${sourceId}-${hash}`;
}

type NewsApiArticle = {
  title: string;
  description?: string;
  url: string;
  publishedAt: string;
  urlToImage?: string;
  source: { id: string | null; name: string };
};

type NewsApiResponse = {
  status: string;
  articles: NewsApiArticle[];
};

export class NewsApiSource implements NewsSource {
  id = "newsapi-headlines";
  name = "NewsAPI Headlines";
  categories = ["Headlines"];
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async fetchArticles(): Promise<NewsArticle[]> {
    try {
      const url = new URL("https://newsapi.org/v2/top-headlines");
      url.searchParams.set("country", "us");
      url.searchParams.set("pageSize", "50");

      const res = await fetch(url.toString(), {
        headers: { "X-Api-Key": this.apiKey },
        next: { revalidate: 0 },
      });

      if (!res.ok) {
        console.error("NewsAPI request failed:", res.status, await res.text());
        return [];
      }

      const data = (await res.json()) as NewsApiResponse;
      return (data.articles ?? [])
        .filter((article) => article.title && article.url)
        .map((article) => ({
          id: stableId(this.id, article.url),
          title: article.title,
          summary: article.description,
          url: article.url,
          sourceId: this.id,
          sourceName: article.source.name,
          category: "Headlines",
          publishedAt: new Date(article.publishedAt).toISOString(),
          imageUrl: article.urlToImage ?? undefined,
        }));
    } catch (error) {
      console.error("Failed to fetch NewsAPI:", error);
      return [];
    }
  }
}

export function createNewsApiSource(): NewsApiSource | null {
  const apiKey = process.env.NEWSAPI_KEY;
  if (!apiKey) return null;
  return new NewsApiSource(apiKey);
}
