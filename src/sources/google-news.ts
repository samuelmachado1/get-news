import { createHash } from "crypto";
import Parser from "rss-parser";
import type { NewsArticle } from "@/lib/news/types";

const parser = new Parser({
  headers: {
    "User-Agent": "get-news/0.1.0",
    Accept: "application/rss+xml, application/xml, text/xml",
  },
});

const SOURCE_ID = "google-news";
const RSS_BASE = "https://news.google.com/rss/search";

function stableId(url: string): string {
  const hash = createHash("sha256").update(url).digest("hex").slice(0, 16);
  return `${SOURCE_ID}-${hash}`;
}

function parseTitleAndPublisher(rawTitle: string): { title: string; publisher?: string } {
  const sep = " - ";
  const idx = rawTitle.lastIndexOf(sep);
  if (idx > 0) {
    return { title: rawTitle.slice(0, idx).trim(), publisher: rawTitle.slice(idx + sep.length).trim() };
  }
  return { title: rawTitle.trim() };
}

export async function searchGoogleNews(query: string): Promise<NewsArticle[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const params = new URLSearchParams({ q: trimmed, hl: "pt-BR", gl: "BR", ceid: "BR:pt-419" });
  const url = `${RSS_BASE}?${params.toString()}`;

  try {
    const feed = await parser.parseURL(url);
    return (feed.items ?? [])
      .filter((item) => item.title && item.link)
      .map((item) => {
        const link = item.link!;
        const { title, publisher } = parseTitleAndPublisher(item.title!);
        const publishedAt = item.isoDate ?? item.pubDate ?? new Date().toISOString();

        return {
          id: stableId(link),
          title,
          summary: item.contentSnippet ?? item.content ?? undefined,
          url: link,
          sourceId: SOURCE_ID,
          sourceName: publisher ?? "Google News",
          category: "Busca Google",
          publishedAt: new Date(publishedAt).toISOString(),
        } satisfies NewsArticle;
      });
  } catch (error) {
    console.error(`Google News search failed for "${trimmed}":`, error);
    return [];
  }
}
