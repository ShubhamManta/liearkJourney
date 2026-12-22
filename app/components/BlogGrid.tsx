"use client";

import { PlaceBlog } from "@/redux/features/myFunction";
import BlogCard from "./BlogCard";

interface BlogGridProps {
  places: PlaceBlog[];
  status: "idle" | "pending" | "fulfilled" | "rejected";
  error: string | null;
  onReadStory: (place: PlaceBlog) => void;
  onRetry: () => void;
  onResetFilters: () => void;
}

export default function BlogGrid({
  places,
  status,
  error,
  onReadStory,
  onRetry,
  onResetFilters,
}: BlogGridProps) {
  // Pending State — Editorial Skeleton Cards
  if (status === "pending") {
    return (
      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="grid gap-7 sm:grid-cols-2">
          {[1, 2, 3, 4].map((index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-[#e7e2d9] bg-white"
            >
              <div className="aspect-[16/10] animate-pulse bg-[#ece8e0]" />
              <div className="space-y-3 p-6">
                <div className="h-3 w-28 animate-pulse rounded-full bg-[#ece8e0]" />
                <div className="h-7 w-4/5 animate-pulse rounded bg-[#ece8e0]" />
                <div className="h-4 w-full animate-pulse rounded bg-[#ece8e0]" />
                <div className="h-4 w-2/3 animate-pulse rounded bg-[#ece8e0]" />
                <div className="flex justify-between pt-4">
                  <div className="h-4 w-32 animate-pulse rounded bg-[#ece8e0]" />
                  <div className="h-7 w-16 animate-pulse rounded-full bg-[#ece8e0]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // Rejected State — Friendly Retry Panel
  if (status === "rejected") {
    return (
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-lg rounded-3xl border border-red-200 bg-white p-10 text-center shadow-xs">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4" />
              <path d="M12 16h.01" />
            </svg>
          </div>
          <h3 className="mt-4 font-serif text-2xl font-medium text-[#171614]">
            Could not load hotel blogs
          </h3>
          <p className="mt-2 text-sm text-[#5e5a54]">
            {error ?? "An unexpected error occurred while fetching stories."}
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-6 inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#1b4332] px-6 text-sm font-medium text-white transition-colors hover:bg-[#143326]"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  // Empty Filtered Results State
  if (places.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-md rounded-3xl border border-[#e7e2d9] bg-white p-10 text-center">
          <p className="font-serif text-2xl font-medium text-[#171614]">
            No matching stories found
          </p>
          <p className="mt-2 text-sm text-[#5e5a54]">
            Try clearing your search term or selecting another destination.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex h-10 cursor-pointer items-center rounded-full border border-[#d6d0c4] px-5 text-sm font-medium text-[#171614] transition-colors hover:bg-[#f3f0ea]"
          >
            Reset Filters
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
      <div className="grid gap-7 sm:grid-cols-2">
        {places.map((place) => (
          <BlogCard key={place.id} place={place} onReadStory={onReadStory} />
        ))}
      </div>
    </section>
  );
}
