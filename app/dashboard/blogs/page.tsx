"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useCookies } from "react-cookie";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { selectDashboard } from "@/redux/features/dashboardSlice";
import {
  ApiBlogPost,
  BlogPostStatus,
  PlaceBlog,
  fetchApiBlogs,
  selectApiBlogs,
  selectApiBlogsError,
  selectApiBlogsLoading,
  selectUpdateBlogStatusUpdatingId,
  updateBlogStatus,
} from "@/redux/features/myFunction";
import { useToast } from "@/components/ToastProvider";
import BlogReaderModal from "@/components/BlogReaderModal";
import BlogPostModal from "@/components/dashboard/BlogPostModal";
import { AUTH_COOKIE_NAMES } from "../../../utils/authCookies";

const BLOG_STATUS_OPTIONS: BlogPostStatus[] = ["ACTIVE", "APPROVED", "SUSPEND"];

function getStatusBadgeClasses(status?: string): string {
  switch ((status || "").toUpperCase()) {
    case "APPROVED":
      return "border-sky-200 bg-sky-50/95 text-sky-800 hover:border-sky-300";
    case "SUSPEND":
      return "border-rose-200 bg-rose-50/95 text-rose-700 hover:border-rose-300";
    case "ACTIVE":
    default:
      return "border-[#c8dbd0] bg-[#edf3ef]/95 text-[#1b4332] hover:border-[#1b4332]/50";
  }
}

const FALLBACK_IMAGES = [
  "/blogs/blogOne.webp",
  "/blogs/blogtwo.webp",
  "/blogs/blogthree.jpeg",
  "/blogs/blogfour.webp",
];

function toPlaceBlog(blog: ApiBlogPost, index: number): PlaceBlog & {
  apiStatus?: string;
} {
  const locationText = blog.location?.trim() || "India";
  const [cityPart, ...districtParts] = locationText.split(",");
  const city = cityPart?.trim() || locationText;
  const district = districtParts.join(",").trim() || "";
  const propertyName =
    blog.propertyName?.trim() || blog.publishedBy?.trim() || "Partner Property";
  const categoryRaw = blog.category?.trim() || "HOTEL";
  const propertyType =
    categoryRaw.charAt(0).toUpperCase() + categoryRaw.slice(1).toLowerCase();
  const rawImage = blog.coverImageUrl?.trim() || "";
  const image =
    rawImage && (/^https?:\/\//i.test(rawImage) || rawImage.startsWith("/"))
      ? rawImage
      : FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];
  const tags = (blog.tags ?? []).map((t) => t.replace(/^#+/, "")).filter(Boolean);

  return {
    id: index + 1,
    name: propertyName,
    slug: blog.id || `blog-${index + 1}`,
    place: city,
    location: {
      city,
      district,
      state: "",
      country: "",
      address: blog.address?.trim() || locationText,
    },
    propertyType,
    category: blog.badgeLabel?.trim() || propertyType,
    description: blog.excerpt?.trim() || "",
    highlights: blog.highlights ?? [],
    amenities: blog.amenities ?? [],
    blog: {
      title: blog.title?.trim() || "Untitled Story",
      excerpt: blog.excerpt?.trim() || "",
      content: blog.content?.trim() || "",
      tags,
    },
    website: blog.bookingUrl?.trim() || null,
    image,
    apiStatus: blog.status,
  };
}

export default function BlogsPage() {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const apiBlogs = useAppSelector(selectApiBlogs);
  const isLoading = useAppSelector(selectApiBlogsLoading);
  const error = useAppSelector(selectApiBlogsError);
  const updatingStatusId = useAppSelector(selectUpdateBlogStatusUpdatingId);
  const { searchQuery } = useAppSelector(selectDashboard);
  const [cookies] = useCookies([AUTH_COOKIE_NAMES.accessToken]);

  const accessToken =
    typeof cookies[AUTH_COOKIE_NAMES.accessToken] === "string"
      ? cookies[AUTH_COOKIE_NAMES.accessToken]
      : undefined;

  const [typeFilter, setTypeFilter] = useState("All");
  const [previewBlog, setPreviewBlog] = useState<PlaceBlog | null>(null);
  const [editingBlog, setEditingBlog] = useState<ApiBlogPost | null>(null);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchApiBlogs({ accessToken }));
  }, [dispatch, accessToken]);

  const blogEntries = useMemo(
    () =>
      apiBlogs.map((raw, idx) => ({
        raw,
        place: toPlaceBlog(raw, idx),
      })),
    [apiBlogs]
  );

  const places = useMemo(() => blogEntries.map((e) => e.place), [blogEntries]);

  const propertyTypes = [
    "All",
    ...Array.from(new Set(places.map((p) => p.propertyType))),
  ];

  const q = searchQuery.trim().toLowerCase();
  const filteredEntries = blogEntries.filter(({ place }) => {
    const matchesType =
      typeFilter === "All" || place.propertyType === typeFilter;
    const matchesQuery =
      !q ||
      `${place.name} ${place.place} ${place.category} ${place.blog.title} ${place.blog.excerpt} ${place.blog.tags.join(" ")}`
        .toLowerCase()
        .includes(q);
    return matchesType && matchesQuery;
  });

  const handleCloseModal = () => {
    setIsPostModalOpen(false);
    setEditingBlog(null);
  };

  const handleRefresh = () => {
    dispatch(fetchApiBlogs({ accessToken }));
  };

  const handleStatusChange = async (
    blogId: string,
    nextStatus: BlogPostStatus
  ) => {
    try {
      await dispatch(
        updateBlogStatus({ id: blogId, status: nextStatus, accessToken })
      ).unwrap();
      showToast(`Blog status updated to ${nextStatus}`, "success");
    } catch (err) {
      const errorMessage =
        typeof err === "string"
          ? err
          : "Failed to update blog status. Please try again.";
      showToast(errorMessage, "error");
    }
  };

  return (
    <div className="animate-fade-up space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {propertyTypes.map((type) => {
            const count =
              type === "All"
                ? places.length
                : places.filter((p) => p.propertyType === type).length;
            const active = typeFilter === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setTypeFilter(type)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold shadow-xs transition-all ${
                  active
                    ? "border-[#1b4332] bg-[#1b4332] text-white"
                    : "border-[#dcd6cc] bg-white text-[#5e5a54] hover:border-[#1b4332]/40 hover:text-[#171614]"
                }`}
              >
                {type} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={isLoading}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#dcd6cc] bg-white px-4 text-xs font-semibold text-[#4a4640] shadow-xs transition-all hover:border-[#1b4332]/40 hover:text-[#1b4332] hover:shadow-sm disabled:opacity-60"
          >
            <svg
              className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12a9 9 0 1 1-2.64-6.36" />
              <path d="M21 3v6h-6" />
            </svg>
            Refresh
          </button>

          <button
            type="button"
            onClick={() => setIsPostModalOpen(true)}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#1b4332] px-5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#143326] active:scale-[0.98] sm:text-sm"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
            Post New Blog
          </button>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700 shadow-xs"
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={handleRefresh}
            className="cursor-pointer rounded-full border border-red-200 bg-white px-4 py-1 text-xs font-semibold text-red-700 hover:bg-red-100"
          >
            Retry
          </button>
        </div>
      )}

      {/* Loading Skeleton */}
      {isLoading && places.length === 0 ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="overflow-hidden rounded-[20px] border border-[#dcd6cc] bg-white shadow-[0_6px_24px_-12px_rgba(23,22,20,0.1)]"
            >
              <div className="aspect-[16/10] w-full animate-pulse bg-[#ece8e0]" />
              <div className="space-y-3 p-5">
                <div className="h-3 w-24 animate-pulse rounded bg-[#ece8e0]" />
                <div className="h-5 w-4/5 animate-pulse rounded bg-[#ece8e0]" />
                <div className="h-3 w-full animate-pulse rounded bg-[#f2eee7]" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredEntries.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredEntries.map(({ raw, place }) => (
            <article
              key={place.slug}
              className="group flex flex-col overflow-hidden rounded-[20px] border border-[#dcd6cc] bg-white shadow-[0_6px_24px_-12px_rgba(23,22,20,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c8dbd0] hover:shadow-[0_14px_32px_-14px_rgba(23,22,20,0.18)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#ebe6dd] bg-[#ece8e0]">
                <Image
                  src={place.image}
                  alt={`${place.name} — ${place.blog.title}`}
                  fill
                  unoptimized={/^https?:\/\//i.test(place.image)}
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171614]/55 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#1b4332] uppercase shadow-xs">
                    {place.propertyType}
                  </span>
                  <span className="rounded-full bg-[#171614]/55 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-xs">
                    {place.place}
                  </span>
                </div>
                {raw.id && (
                  <div className="absolute top-3 right-3">
                    <div className="relative">
                      <select
                        aria-label={`Change status for ${place.blog.title}`}
                        value={(place.apiStatus || "ACTIVE").toUpperCase()}
                        disabled={updatingStatusId === raw.id}
                        onChange={(e) =>
                          handleStatusChange(
                            raw.id,
                            e.target.value as BlogPostStatus
                          )
                        }
                        className={`cursor-pointer appearance-none rounded-full border py-1 pr-6 pl-2.5 text-[10px] font-semibold shadow-xs backdrop-blur-xs transition-colors focus:ring-2 focus:ring-[#1b4332]/25 focus:outline-none disabled:cursor-wait disabled:opacity-70 ${getStatusBadgeClasses(place.apiStatus)}`}
                      >
                        {!BLOG_STATUS_OPTIONS.includes(
                          (place.apiStatus || "ACTIVE").toUpperCase() as BlogPostStatus
                        ) && (
                          <option value={(place.apiStatus || "ACTIVE").toUpperCase()}>
                            {(place.apiStatus || "ACTIVE").toUpperCase()}
                          </option>
                        )}
                        {BLOG_STATUS_OPTIONS.map((statusOption) => (
                          <option key={statusOption} value={statusOption}>
                            {statusOption}
                          </option>
                        ))}
                      </select>
                      <svg
                        className={`pointer-events-none absolute top-1/2 right-2 h-3 w-3 -translate-y-1/2 opacity-75 ${updatingStatusId === raw.id ? "animate-spin" : ""}`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        {updatingStatusId === raw.id ? (
                          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                        ) : (
                          <path d="m6 9 6 6 6-6" />
                        )}
                      </svg>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#9a5b25] uppercase">
                    {place.name}
                  </p>
                  <h2 className="mt-1.5 line-clamp-2 font-serif text-xl leading-snug font-medium text-[#171614]">
                    {place.blog.title}
                  </h2>
                  {place.blog.excerpt && (
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5e5a54]">
                      {place.blog.excerpt}
                    </p>
                  )}

                  {place.blog.tags.length > 0 && (
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {place.blog.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#e6e1d8] bg-[#f7f5f0] px-2.5 py-0.5 text-[10px] font-medium text-[#5e5a54]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#ebe6dd] pt-4">
                  <span className="text-[11px] text-[#787269]">
                    {place.highlights.length} highlights ·{" "}
                    {place.amenities.length} amenities
                  </span>
                  <div className="flex items-center gap-2">
                    {raw.id && (
                      <button
                        type="button"
                        onClick={() => setEditingBlog(raw)}
                        aria-label={`Edit ${place.blog.title}`}
                        title="Edit blog"
                        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#dcd6cc] bg-white text-[#4a4640] shadow-xs transition-colors hover:border-[#1b4332] hover:bg-[#edf3ef] hover:text-[#1b4332]"
                      >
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
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
                        </svg>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setPreviewBlog(place)}
                      className="cursor-pointer rounded-full border border-[#c8dbd0] bg-[#edf3ef] px-4 py-1.5 text-xs font-semibold text-[#1b4332] shadow-xs transition-colors hover:bg-[#1b4332] hover:text-white"
                    >
                      Read / Preview
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-[20px] border border-[#dcd6cc] bg-white px-6 py-16 text-center shadow-[0_6px_24px_-12px_rgba(23,22,20,0.1)]">
          <p className="font-serif text-xl text-[#171614]">
            {error
              ? "Unable to load blogs"
              : places.length === 0
                ? "No blogs posted yet"
                : "No blogs match your filter"}
          </p>
          <p className="mt-1 text-xs text-[#787269]">
            {error
              ? "Click Retry above or check your connection."
              : places.length === 0
                ? "Publish your first travel story to see it here."
                : "Try clearing your search or publish a new travel story."}
          </p>
          <button
            type="button"
            onClick={() => setIsPostModalOpen(true)}
            className="mt-5 inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#1b4332] px-5 text-xs font-semibold text-white shadow-sm hover:bg-[#143326]"
          >
            + Post New Blog
          </button>
        </div>
      )}

      {/* Article Reader Preview */}
      <BlogReaderModal
        place={previewBlog}
        onClose={() => setPreviewBlog(null)}
      />

      {/* Post / Edit Blog Modal Form */}
      <BlogPostModal
        key={editingBlog?.id ?? (isPostModalOpen ? "create" : "closed")}
        isOpen={isPostModalOpen || Boolean(editingBlog)}
        blogToEdit={editingBlog}
        onClose={handleCloseModal}
      />
    </div>
  );
}
