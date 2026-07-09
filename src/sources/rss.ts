import { createHash } from "crypto";
import Parser from "rss-parser";
import type { NewsArticle } from "@/lib/news/types";
import type { NewsSource } from "./base";

const parser = new Parser();

function stableId(sourceId: string, url: string): string {
  const hash = createHash("sha256").update(url).digest("hex").slice(0, 16);
  return `${sourceId}-${hash}`;
}

type RssFeedConfig = {
  id: string;
  name: string;
  url: string;
  category: string;
};

export class RssFeedSource implements NewsSource {
  id: string;
  name: string;
  categories?: string[];
  private feedUrl: string;
  private category: string;

  constructor(config: RssFeedConfig) {
    this.id = config.id;
    this.name = config.name;
    this.feedUrl = config.url;
    this.category = config.category;
    this.categories = [config.category];
  }

  async fetchArticles(): Promise<NewsArticle[]> {
    try {
      const feed = await parser.parseURL(this.feedUrl);
      return (feed.items ?? [])
        .filter((item) => item.title && item.link)
        .map((item) => {
          const url = item.link!;
          const publishedAt = item.isoDate ?? item.pubDate ?? new Date().toISOString();
          const imageUrl =
            item.enclosure?.url ??
            (item as { "media:content"?: { $?: { url?: string } } })["media:content"]?.$?.url;

          return {
            id: stableId(this.id, url),
            title: item.title!,
            summary: item.contentSnippet ?? item.content ?? undefined,
            url,
            sourceId: this.id,
            sourceName: this.name,
            category: this.category,
            publishedAt: new Date(publishedAt).toISOString(),
            imageUrl,
          } satisfies NewsArticle;
        });
    } catch (error) {
      console.error(`Failed to fetch RSS feed ${this.id}:`, error);
      return [];
    }
  }
}

const RSS_FEEDS: RssFeedConfig[] = [
  {
    id: "bbc-world",
    name: "BBC World",
    url: "https://feeds.bbci.co.uk/news/world/rss.xml",
    category: "World",
  },
  {
    id: "reuters-top",
    name: "Reuters",
    url: "https://www.reutersagency.com/feed/?taxonomy=best-topics&post_type=best",
    category: "Top",
  },
  {
    id: "techcrunch",
    name: "TechCrunch",
    url: "https://techcrunch.com/feed/",
    category: "Technology",
  },
];

export function createRssSources(): RssFeedSource[] {
  return RSS_FEEDS.map((feed) => new RssFeedSource(feed));
}
