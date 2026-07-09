"use client";

type BookmarkButtonProps = {
  isBookmarked: boolean;
  onClick: () => void;
};

export function BookmarkButton({ isBookmarked, onClick }: BookmarkButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isBookmarked ? "Remove bookmark" : "Add bookmark"}
      className="shrink-0 rounded p-1 text-gray-400 transition hover:text-yellow-500"
    >
      <svg
        className="h-5 w-5"
        fill={isBookmarked ? "currentColor" : "none"}
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
        />
      </svg>
    </button>
  );
}
