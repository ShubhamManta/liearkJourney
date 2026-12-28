"use client";

import Link from "next/link";

interface CategoryFilterBarProps {
  destinations: string[];
  activeFilter: string;
  searchQuery: string;
  totalResults: number;
  status: "idle" | "pending" | "fulfilled" | "rejected";
  onFilterChange: (filter: string) => void;
  onSearchChange: (query: string) => void;
}

export default function CategoryFilterBar({
  destinations,
  activeFilter,
  searchQuery,
  totalResults,
  status,
  onFilterChange,
  onSearchChange,
}: CategoryFilterBarProps) {


  return (
    <section
      id="stories"
      className="mx-auto max-w-7xl px-5 pt-6 pb-4 sm:px-8"
    >
      <div className="flex flex-col gap-5 border-b border-[#e7e2d9] pb-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#6d685f] uppercase">
              Latest Dispatches
            </p>
            <h2 className="mt-1 font-serif text-3xl font-medium tracking-tight text-[#171614]">
              Hotel &amp; Resort Blogs
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e7e2d9] bg-white px-3 py-1 text-[11px] font-medium text-[#5e5a54]">
              <span
                className={`h-2 w-2 rounded-full ${status === "pending"
                    ? "animate-pulse bg-amber-500"
                    : status === "rejected"
                      ? "bg-red-500"
                      : "bg-emerald-600"
                  }`}
              />
              {status === "pending"
                ? "Fetching stories…"
                : status === "rejected"
                  ? "Sync failed"
                  : `${totalResults} ${totalResults === 1 ? "story" : "stories"} published`}
            </span>

            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1b4332]/25 bg-[#edf3ef] px-4 py-1.5 text-xs font-semibold text-[#1b4332] shadow-xs transition-all hover:border-[#1b4332] hover:bg-[#1b4332] hover:text-[#faf9f6]"
            >
              <span>View All Blogs</span>
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Filter Chips & Search */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            {destinations.map((dest) => {
              const isActive = activeFilter === dest;
              return (
                <button
                  key={dest}
                  type="button"
                  onClick={() => onFilterChange(dest)}
                  className={`shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-all ${isActive
                      ? "bg-[#171614] text-[#faf9f6] shadow-xs"
                      : "border border-[#e2dcd1] bg-white text-[#5e5a54] hover:border-[#1b4332]/40 hover:text-[#171614]"
                    }`}
                >
                  {dest}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <svg
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8c857b]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search hotels, cities, or tags..."
              aria-label="Search hotel blogs"
              className="h-10 w-full rounded-full border border-[#dfd9ce] bg-white pr-4 pl-10 text-sm text-[#171614] placeholder:text-[#968f84] focus:border-[#1b4332] focus:ring-2 focus:ring-[#1b4332]/15 focus:outline-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
