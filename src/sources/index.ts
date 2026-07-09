import type { NewsSourceInfo } from "@/lib/news/types";
import type { NewsSource } from "./base";
import { createNewsApiSource } from "./newsapi";
import { createRssSources } from "./rss";

export function getEnabledSources(): NewsSource[] {
  const sources: NewsSource[] = createRssSources();
  const newsApi = createNewsApiSource();
  if (newsApi) sources.push(newsApi);
  return sources;
}

export function getSourceInfos(): NewsSourceInfo[] {
  return getEnabledSources().map((source) => ({
    id: source.id,
    name: source.name,
    categories: source.categories,
  }));
}
