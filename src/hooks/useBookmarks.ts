"use client";

import { useCallback, useEffect, useState } from "react";
import type { NewsArticle } from "@/lib/news/types";

const STORAGE_KEY = "get-news-bookmarks";

function getInitialBookmarks(): NewsArticle[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<NewsArticle[]>(getInitialBookmarks);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
  }, [bookmarks]);

  const isBookmarked = useCallback(
    (id: string) => bookmarks.some((b) => b.id === id),
    [bookmarks]
  );

  const toggleBookmark = useCallback((article: NewsArticle) => {
    setBookmarks((prev) => {
      if (prev.some((b) => b.id === article.id)) {
        return prev.filter((b) => b.id !== article.id);
      }
      return [...prev, article];
    });
  }, []);

  return { bookmarks, toggleBookmark, isBookmarked };
}
