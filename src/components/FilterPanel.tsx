"use client";
import type { NewsSourceInfo } from "@/lib/news/types";

type FilterPanelProps = {
  sources: NewsSourceInfo[];
  selectedSources: string[];
  onSourcesChange: (sources: string[]) => void;
  category: string;
  onCategoryChange: (category: string) => void;
  from: string;
  onFromChange: (from: string) => void;
  to: string;
  onToChange: (to: string) => void;
  categories: string[];
  googleSearchMode?: boolean;
};

export function FilterPanel({
  sources,
  selectedSources,
  onSourcesChange,
  category,
  onCategoryChange,
  from,
  onFromChange,
  to,
  onToChange,
  categories,
  googleSearchMode = false,
}: FilterPanelProps) {
  const toggleSource = (id: string) => {
    if (selectedSources.includes(id)) onSourcesChange(selectedSources.filter((s) => s !== id));
    else onSourcesChange([...selectedSources, id]);
  };

  return (
    <aside className="w-64 shrink-0 space-y-6 rounded-xl border border-gray-200 bg-white p-4">
      <div>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">Sources</h2>
        {googleSearchMode ? (
          <p className="text-sm text-gray-600">Buscando no Google News</p>
        ) : (
          <div className="space-y-2">
            {sources.map((source) => (
              <label key={source.id} className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={selectedSources.includes(source.id)}
                  onChange={() => toggleSource(source.id)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                {source.name}
              </label>
            ))}
          </div>
        )}
      </div>
      <div>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">Category</h2>
        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          disabled={googleSearchMode}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
        >
          <option value="">All categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>
      <div>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">Date range</h2>
        <div className="space-y-2">
          <label className="block text-xs text-gray-500">From</label>
          <input
            type="date"
            value={from}
            onChange={(e) => onFromChange(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <label className="block text-xs text-gray-500">To</label>
          <input
            type="date"
            value={to}
            onChange={(e) => onToChange(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>
    </aside>
  );
}
