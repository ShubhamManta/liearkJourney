"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";
import BlogReaderModal from "@/components/BlogReaderModal";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  PlaceBlog,
  fetchBlogs,
  selectAllPlaces,
  selectBlogsError,
  selectBlogsLoading,
  selectBlogsStatus,
} from "@/redux/features/myFunction";

const BASE_CATEGORIES = ["ALL", "RESORT", "HOTEL", "VILLA", "COTTAGE"];

type SortOption = "latest" | "title" | "property";

export default function AllBlogsPage() {
  const dispatch = useAppDispatch();
  const places = useAppSelector(selectAllPlaces);
  const status = useAppSelector(selectBlogsStatus);
  const loading = useAppSelector(selectBlogsLoading);
  const error = useAppSelector(selectBlogsError);

  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("latest");
  const [activeStory, setActiveStory] = useState<PlaceBlog | null>(null);

  useEffect(() => {
    dispatch(
      fetchBlogs({
        page: 1,
        limit: 20,
        ...(selectedCategory !== "ALL" ? { category: selectedCategory } : {}),
      })
    );
  }, [dispatch, selectedCategory]);

  const categories = useMemo(() => {
    const discovered = places
      .map((p) => p.propertyType.trim().toUpperCase())
      .filter(Boolean);
    return Array.from(new Set([...BASE_CATEGORIES, ...discovered]));
  }, [places]);

  const cityCount = useMemo(
    () =>
      new Set(
        places.map((p) => p.location.city.trim().toLowerCase()).filter(Boolean)
      ).size,
    [places]
  );

  const typeCount = useMemo(
    () =>
      new Set(
        places.map((p) => p.propertyType.trim().toLowerCase()).filter(Boolean)
      ).size,
    [places]
  );

  const filteredAndSortedPlaces = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = places.filter((item) => {
      if (!q) return true;
      return [
        item.name,
        item.place,
        item.category,
        item.propertyType,
        item.location.city,
        item.location.district,
        item.location.address,
        item.blog.title,
        item.blog.excerpt,
        ...item.blog.tags,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });

    if (sortBy === "title") {
      return [...list].sort((a, b) => a.blog.title.localeCompare(b.blog.title));
    }
    if (sortBy === "property") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [places, searchQuery, sortBy]);

  const handleRefresh = () => {
    dispatch(
      fetchBlogs({
        page: 1,
        limit: 20,
        ...(selectedCategory !== "ALL" ? { category: selectedCategory } : {}),
      })
    );
  };

  const handleResetFilters = () => {
    setSelectedCategory("ALL");
    setSearchQuery("");
    setSortBy("latest");
  };

  const isFetching = loading || status === "idle" || status === "pending";
  const hasActiveFilters =
    selectedCategory !== "ALL" || searchQuery.trim().length > 0 || sortBy !== "latest";

  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f6] text-[#171614]">
      <Header onRefresh={handleRefresh} isRefreshing={isFetching} />

      <main className="flex-1">
        {/* Editorial Archive Header */}
        <section className="border-b border-[#e7e2d9] bg-gradient-to-b from-[#f3f0ea]/80 via-[#faf9f6] to-[#faf9f6]">
          <div className="mx-auto max-w-7xl px-5 pt-10 pb-10 sm:px-8 sm:pt-14 sm:pb-12">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 text-xs font-medium text-[#6d685f]"
            >
              <Link
                href="/"
                className="transition-colors hover:text-[#1b4332]"
              >
                Home
              </Link>
              <span aria-hidden="true" className="text-[#c9c2b6]">
                /
              </span>
              <span className="font-semibold text-[#1b4332]">All Blogs</span>
            </nav>

            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#9a5b25] uppercase">
                  <span className="h-px w-6 bg-[#9a5b25]/50" />
                  The Journal Archive
                </p>
                <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#171614] sm:text-5xl">
                  All Hotel &amp; Resort Blogs
                </h1>
                <p className="mt-3 text-[15px] leading-relaxed text-[#5e5a54] sm:text-base">
                  Explore every published destination guide, hillside retreat,
                  and boutique stay story contributed by our verified partner
                  properties.
                </p>
              </div>

              {/* Compact Summary Stats */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                <div className="rounded-2xl border border-[#e2dcd1] bg-white px-4 py-3.5 shadow-[0_6px_24px_-16px_rgba(23,22,20,0.18)] sm:px-5">
                  <p className="font-serif text-2xl font-medium text-[#1b4332]">
                    {isFetching ? "—" : places.length}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[#6d685f]">
                    Published
                  </p>
                </div>
                <div className="rounded-2xl border border-[#e2dcd1] bg-white px-4 py-3.5 shadow-[0_6px_24px_-16px_rgba(23,22,20,0.18)] sm:px-5">
                  <p className="font-serif text-2xl font-medium text-[#1b4332]">
                    {isFetching ? "—" : cityCount}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[#6d685f]">
                    Destinations
                  </p>
                </div>
                <div className="rounded-2xl border border-[#e2dcd1] bg-white px-4 py-3.5 shadow-[0_6px_24px_-16px_rgba(23,22,20,0.18)] sm:px-5">
                  <p className="font-serif text-2xl font-medium text-[#1b4332]">
                    {isFetching ? "—" : typeCount}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[#6d685f]">
                    Stay Types
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filter & Search Toolbar */}
        <section className="mx-auto max-w-7xl px-5 pt-8 pb-4 sm:px-8">
          <div className="flex flex-col gap-4 rounded-2xl border border-[#e2dcd1] bg-white p-4 shadow-[0_8px_28px_-18px_rgba(23,22,20,0.16)] sm:p-5">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              {/* Category Chips */}
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  const label =
                    cat === "ALL"
                      ? "All Stays"
                      : cat.charAt(0) + cat.slice(1).toLowerCase();
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                        isActive
                          ? "bg-[#1b4332] text-[#faf9f6] shadow-xs"
                          : "border border-[#e2dcd1] bg-[#faf9f6] text-[#5e5a54] hover:border-[#1b4332]/40 hover:text-[#171614]"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Search & Sort Controls */}
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="relative w-full sm:w-64 lg:w-72">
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
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search title, hotel, city, tag..."
                    aria-label="Search all hotel blogs"
                    className="h-10 w-full rounded-full border border-[#dfd9ce] bg-[#faf9f6] pr-4 pl-10 text-sm text-[#171614] placeholder:text-[#968f84] focus:border-[#1b4332] focus:bg-white focus:ring-2 focus:ring-[#1b4332]/15 focus:outline-none"
                  />
                </div>

                <div className="relative shrink-0">
                  <select
                    aria-label="Sort blogs"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="h-10 w-full cursor-pointer appearance-none rounded-full border border-[#dfd9ce] bg-[#faf9f6] pr-9 pl-4 text-xs font-semibold text-[#3b3833] focus:border-[#1b4332] focus:bg-white focus:ring-2 focus:ring-[#1b4332]/15 focus:outline-none sm:w-auto"
                  >
                    <option value="latest">Sort: Latest</option>
                    <option value="title">Sort: Title A–Z</option>
                    <option value="property">Sort: Hotel A–Z</option>
                  </select>
                  <svg
                    className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-[#6d685f]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#efeae2] pt-3 text-xs text-[#6d685f]">
              <span className="inline-flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isFetching
                      ? "animate-pulse bg-amber-500"
                      : status === "rejected"
                        ? "bg-red-500"
                        : "bg-emerald-600"
                  }`}
                />
                {isFetching
                  ? "Loading published stories…"
                  : status === "rejected"
                    ? "Unable to sync stories"
                    : `Showing ${filteredAndSortedPlaces.length} of ${places.length} ${
                        places.length === 1 ? "story" : "stories"
                      }`}
              </span>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="cursor-pointer font-semibold text-[#1b4332] underline-offset-4 hover:underline"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Blog Cards Grid */}
        <section className="mx-auto max-w-7xl px-5 pt-4 pb-16 sm:px-8">
          {isFetching ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((idx) => (
                <div
                  key={idx}
                  className="overflow-hidden rounded-2xl border border-[#e7e2d9] bg-white shadow-xs"
                >
                  <div className="aspect-[16/10] animate-pulse bg-[#ece8e0]" />
                  <div className="space-y-3 p-6">
                    <div className="h-3 w-24 animate-pulse rounded-full bg-[#ece8e0]" />
                    <div className="h-6 w-4/5 animate-pulse rounded bg-[#ece8e0]" />
                    <div className="h-4 w-full animate-pulse rounded bg-[#f2eee7]" />
                    <div className="h-4 w-2/3 animate-pulse rounded bg-[#f2eee7]" />
                    <div className="flex justify-between pt-4">
                      <div className="h-4 w-28 animate-pulse rounded bg-[#ece8e0]" />
                      <div className="h-7 w-16 animate-pulse rounded-full bg-[#ece8e0]" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : status === "rejected" ? (
            <div className="mx-auto max-w-lg rounded-3xl border border-red-200 bg-white p-10 text-center shadow-xs">
              <h2 className="font-serif text-2xl font-medium text-[#171614]">
                Could not load blogs
              </h2>
              <p className="mt-2 text-sm text-[#5e5a54]">
                {error ?? "An unexpected error occurred while fetching stories."}
              </p>
              <button
                type="button"
                onClick={handleRefresh}
                className="mt-6 inline-flex h-10 cursor-pointer items-center rounded-full bg-[#1b4332] px-6 text-sm font-medium text-white transition-colors hover:bg-[#143326]"
              >
                Try Again
              </button>
            </div>
          ) : filteredAndSortedPlaces.length === 0 ? (
            <div className="mx-auto max-w-md rounded-3xl border border-[#e7e2d9] bg-white p-12 text-center shadow-xs">
              <p className="font-serif text-2xl font-medium text-[#171614]">
                No stories found
              </p>
              <p className="mt-2 text-sm text-[#5e5a54]">
                Try a different stay type, clear your search query, or browse
                all published journals.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-6 inline-flex h-10 cursor-pointer items-center rounded-full bg-[#1b4332] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#143326]"
              >
                Show All Blogs
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAndSortedPlaces.map((place) => (
                <BlogCard
                  key={place.slug || place.id}
                  place={place}
                  onReadStory={(story) => setActiveStory(story)}
                />
              ))}
            </div>
          )}

          {/* Back to Home Callout */}
          <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#e2dcd1] bg-white px-6 py-7 shadow-[0_10px_30px_-20px_rgba(23,22,20,0.2)] sm:flex-row sm:px-9">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#9a5b25] uppercase">
                Partner Stays
              </p>
              <h2 className="mt-1 font-serif text-2xl font-medium text-[#171614]">
                Want to publish your hotel&apos;s travel story?
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="inline-flex h-10 items-center rounded-full border border-[#d6d0c4] bg-white px-5 text-xs font-semibold text-[#171614] transition-colors hover:bg-[#f3f0ea]"
              >
                &larr; Back to Home
              </Link>
              <Link
                href="/login"
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#1b4332] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#143326]"
              >
                Partner Login
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <BlogReaderModal
        place={activeStory}
        onClose={() => setActiveStory(null)}
      />
    </div>
  );
}
