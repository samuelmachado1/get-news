"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { FilterPanel } from "@/components/FilterPanel";
import { NewsFeed } from "@/components/NewsFeed";
import { BookmarksPanel } from "@/components/BookmarksPanel";
import { useBookmarks } from "@/hooks/useBookmarks";
import type { NewsArticle, NewsResponse, NewsSourceInfo, SearchResponse } from "@/lib/news/types";

async function fetchNewsData(queryString: string): Promise<NewsResponse> {
  const url = queryString ? "/api/news?" + queryString : "/api/news";
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch news");
  return res.json() as Promise<NewsResponse>;
}

async function fetchSearchData(queryString: string): Promise<SearchResponse> {
  const res = await fetch("/api/search?" + queryString);
  if (!res.ok) throw new Error("Failed to search Google News");
  return res.json() as Promise<SearchResponse>;
}

export default function Home() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [sources, setSources] = useState<NewsSourceInfo[]>([]);
  const [cachedAt, setCachedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState("");
  const [activeGoogleQuery, setActiveGoogleQuery] = useState<string | null>(null);
  const [selectedSources, setSelectedSources] = useState<string[]>([]);
  const [category, setCategory] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const { bookmarks, toggleBookmark, isBookmarked } = useBookmarks();

  const isGoogleSearchMode = activeGoogleQuery !== null;

  const buildNewsParams = useCallback(() => {
    const params = new URLSearchParams();
    if (selectedSources.length) params.set("source", selectedSources.join(","));
    if (category) params.set("category", category);
    if (from) params.set("from", from);
    if (to) params.set("to", to);
    return params.toString();
  }, [selectedSources, category, from, to]);

  const buildSearchParams = useCallback(
    (refresh = false) => {
      const params = new URLSearchParams();
      if (activeGoogleQuery) params.set("q", activeGoogleQuery);
      if (from) params.set("from", from);
      if (to) params.set("to", to);
      if (refresh) params.set("refresh", "true");
      return params.toString();
    },
    [activeGoogleQuery, from, to]
  );

  useEffect(() => {
    if (isGoogleSearchMode) return;

    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchNewsData(buildNewsParams());
        if (cancelled) return;
        setArticles(data.articles);
        setSources(data.sources);
        setCachedAt(data.cachedAt);
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [buildNewsParams, isGoogleSearchMode]);

  useEffect(() => {
    if (!isGoogleSearchMode) return;

    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchSearchData(buildSearchParams());
        if (cancelled) return;
        setArticles(data.articles);
        setCachedAt(data.cachedAt);
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [buildSearchParams, isGoogleSearchMode]);

  const handleSearchSubmit = () => {
    const trimmed = searchInput.trim();
    if (!trimmed) return;
    setActiveGoogleQuery(trimmed);
  };

  const handleClearSearch = () => {
    setActiveGoogleQuery(null);
    setSearchInput("");
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      if (isGoogleSearchMode) {
        const data = await fetchSearchData(buildSearchParams(true));
        setArticles(data.articles);
        setCachedAt(data.cachedAt);
      } else {
        await fetch("/api/news/refresh", { method: "POST" });
        const data = await fetchNewsData(buildNewsParams());
        setArticles(data.articles);
        setSources(data.sources);
        setCachedAt(data.cachedAt);
      }
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Refresh failed");
    } finally {
      setRefreshing(false);
    }
  };

  const categories = useMemo(() => {
    const cats = new Set<string>();
    sources.forEach((s) => s.categories?.forEach((c) => cats.add(c)));
    articles.forEach((a) => {
      if (a.category) cats.add(a.category);
    });
    return Array.from(cats).sort();
  }, [sources, articles]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        query={searchInput}
        onQueryChange={setSearchInput}
        onSearchSubmit={handleSearchSubmit}
        onRefresh={handleRefresh}
        refreshing={refreshing}
        onToggleBookmarks={() => setBookmarksOpen((o) => !o)}
        bookmarksOpen={bookmarksOpen}
      />
      {isGoogleSearchMode && (
        <div className="border-b border-blue-100 bg-blue-50">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-sm text-blue-900">
            <p>
              Resultados do Google News para: <strong>{activeGoogleQuery}</strong>
            </p>
            <button
              type="button"
              onClick={handleClearSearch}
              className="rounded-lg border border-blue-200 px-3 py-1 text-sm font-medium text-blue-700 transition hover:bg-blue-100"
            >
              Limpar busca
            </button>
          </div>
        </div>
      )}
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6">
        <FilterPanel
          sources={sources}
          selectedSources={selectedSources}
          onSourcesChange={setSelectedSources}
          category={category}
          onCategoryChange={setCategory}
          from={from}
          onFromChange={setFrom}
          to={to}
          onToChange={setTo}
          categories={categories}
          googleSearchMode={isGoogleSearchMode}
        />
        <NewsFeed
          articles={articles}
          loading={loading}
          error={error}
          isBookmarked={isBookmarked}
          onToggleBookmark={toggleBookmark}
          cachedAt={cachedAt}
        />
      </div>
      {bookmarksOpen && (
        <BookmarksPanel
          bookmarks={bookmarks}
          onToggleBookmark={toggleBookmark}
          onClose={() => setBookmarksOpen(false)}
        />
      )}
    </div>
  );
}
