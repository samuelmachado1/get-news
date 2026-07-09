"use client";
import type { NewsArticle } from "@/lib/news/types";
import { NewsCard } from "./NewsCard";
type BookmarksPanelProps = { bookmarks: NewsArticle[]; onToggleBookmark: (article: NewsArticle) => void; onClose: () => void; };
export function BookmarksPanel({ bookmarks, onToggleBookmark, onClose }: BookmarksPanelProps) {
  return (
    <div className="fixed inset-y-0 right-0 z-20 w-full max-w-md border-l border-gray-200 bg-white shadow-xl">
      <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
        <h2 className="text-lg font-semibold text-gray-900">Bookmarks ({bookmarks.length})</h2>
        <button type="button" onClick={onClose} className="rounded-lg px-3 py-1 text-sm text-gray-500 hover:bg-gray-100">Close</button>
      </div>
      <div className="space-y-3 overflow-y-auto p-4" style={{ maxHeight: "calc(100vh - 57px)" }}>
        {bookmarks.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-500">No bookmarks yet. Save articles with the bookmark icon.</p>
        ) : (
          bookmarks.map((article) => (
            <NewsCard key={article.id} article={article} isBookmarked={true} onToggleBookmark={onToggleBookmark} />
          ))
        )}
      </div>
    </div>
  );
}
