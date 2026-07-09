"use client";
import type { NewsArticle } from "@/lib/news/types";
import { NewsCard } from "./NewsCard";
type NewsFeedProps = {
  articles: NewsArticle[]; loading: boolean; error: string | null;
  isBookmarked: (id: string) => boolean; onToggleBookmark: (article: NewsArticle) => void; cachedAt: string | null;
};
export function NewsFeed({ articles, loading, error, isBookmarked, onToggleBookmark, cachedAt }: NewsFeedProps) {
  if (loading) return <div className="flex flex-1 items-center justify-center py-20"><p className="text-gray-500">Loading articles…</p></div>;
  if (error) return <div className="flex flex-1 items-center justify-center py-20"><p className="text-red-600">{error}</p></div>;
  if (articles.length === 0) return <div className="flex flex-1 items-center justify-center py-20"><p className="text-gray-500">No articles match your filters.</p></div>;
  return (
    <div className="flex-1 space-y-3">
      {cachedAt && <p className="text-xs text-gray-400">Cached at {new Date(cachedAt).toLocaleString()}</p>}
      {articles.map((article) => (
        <NewsCard key={article.id} article={article} isBookmarked={isBookmarked(article.id)} onToggleBookmark={onToggleBookmark} />
      ))}
    </div>
  );
}
