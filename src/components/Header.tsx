"use client";
import { SearchBar } from "./SearchBar";

type HeaderProps = {
  query: string;
  onQueryChange: (q: string) => void;
  onSearchSubmit: () => void;
  onRefresh: () => void;
  refreshing: boolean;
  onToggleBookmarks: () => void;
  bookmarksOpen: boolean;
};

export function Header({
  query,
  onQueryChange,
  onSearchSubmit,
  onRefresh,
  refreshing,
  onToggleBookmarks,
  bookmarksOpen,
}: HeaderProps) {
  return (
    <header className={"sticky top-0 z-10 border-b border-gray-200 bg-white/95 backdrop-blur"}>
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <h1 className="text-xl font-bold tracking-tight text-gray-900">get-news</h1>
        <div className="flex-1">
          <SearchBar value={query} onChange={onQueryChange} onSubmit={onSearchSubmit} />
        </div>
        <button
          type="button"
          onClick={onRefresh}
          disabled={refreshing}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
        >
          {refreshing ? "Refreshing…" : "Refresh"}
        </button>
        <button
          type="button"
          onClick={onToggleBookmarks}
          className={`rounded-lg px-3 py-2 text-sm font-medium transition ${bookmarksOpen ? "bg-blue-600 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50"}`}
        >
          Bookmarks
        </button>
      </div>
    </header>
  );
}
