"use client";
import Image from "next/image";
import type { NewsArticle } from "@/lib/news/types";
import { BookmarkButton } from "./BookmarkButton";

type NewsCardProps = {
  article: NewsArticle;
  isBookmarked: boolean;
  onToggleBookmark: (article: NewsArticle) => void;
};

export function NewsCard({
  article,
  isBookmarked,
  onToggleBookmark,
}: NewsCardProps) {
  const date = new Date(article.publishedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <article className="group flex gap-4 rounded-xl border border-gray-200 bg-white p-4 transition hover:border-gray-300 hover:shadow-sm">
      {article.imageUrl && (
        <div className="relative hidden h-24 w-32 shrink-0 overflow-hidden rounded-lg sm:block">
          <Image
            src={article.imageUrl}
            alt=""
            fill
            unoptimized
            className="object-cover"
          />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
            <span className="font-medium text-blue-600">{article.sourceName}</span>
            {article.category && (
              <span className="rounded-full bg-gray-100 px-2 py-0.5 text-gray-600">
                {article.category}
              </span>
            )}
            <span>{date}</span>
          </div>
          <BookmarkButton
            isBookmarked={isBookmarked}
            onClick={() => onToggleBookmark(article)}
          />
        </div>
        <h3 className="mb-1 text-base font-semibold leading-snug text-gray-900">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 hover:underline"
          >
            {article.title}
          </a>
        </h3>
        {article.summary && (
          <p className="line-clamp-2 text-sm text-gray-600">{article.summary}</p>
        )}
      </div>
    </article>
  );
}
