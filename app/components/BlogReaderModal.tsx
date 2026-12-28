"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { PlaceBlog } from "@/redux/features/myFunction";

interface BlogReaderModalProps {
  place: PlaceBlog | null;
  onClose: () => void;
}

export default function BlogReaderModal({
  place,
  onClose,
}: BlogReaderModalProps) {
  useEffect(() => {
    if (!place) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [place, onClose]);

  if (!place || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-reader-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#171614]/60 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#e7e2d9] bg-[#faf9f6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close article reader"
          className="sticky top-4 float-right z-20 mr-4 mt-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#faf9f6]/95 text-[#171614] shadow-md backdrop-blur transition-colors hover:bg-[#1b4332] hover:text-white"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        {/* Hero Photo */}
        <div className="relative -mt-14 aspect-[16/9] w-full overflow-hidden bg-[#ece8e0] sm:aspect-[21/10]">
          <Image
            src={place.image}
            alt={`${place.name} — ${place.blog.title}`}
            fill
            unoptimized={/^https?:\/\//i.test(place.image)}
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171614]/75 via-[#171614]/20 to-transparent" />
          <div className="absolute right-6 bottom-6 left-6 text-white sm:right-10 sm:bottom-8 sm:left-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold tracking-[0.15em] text-[#1b4332] uppercase">
                {place.propertyType}
              </span>
              <span className="rounded-full bg-black/40 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                {place.category}
              </span>
            </div>
            <h2
              id="blog-reader-title"
              className="mt-3 max-w-2xl font-serif text-2xl leading-tight font-medium sm:text-4xl"
            >
              {place.blog.title}
            </h2>
          </div>
        </div>

        {/* Article Body */}
        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#9a5b25] uppercase">
                Published by {place.name}
              </p>
              <p className="mt-3 font-serif text-xl leading-relaxed text-[#2c2a26] italic">
                &ldquo;{place.blog.excerpt}&rdquo;
              </p>
            </div>

            <div className="space-y-4 border-t border-[#e7e2d9] pt-5 text-[15px] leading-[1.78] text-[#45413b]">
              <p>{place.blog.content}</p>
              <p>{place.description}</p>
            </div>

            {/* Highlights */}
            <div>
              <h3 className="text-xs font-semibold tracking-[0.16em] text-[#6d685f] uppercase">
                Property Highlights
              </h3>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {place.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-center gap-2.5 rounded-xl border border-[#e7e2d9] bg-white px-3.5 py-2.5 text-sm text-[#2c2a26]"
                  >
                    <svg
                      className="h-4 w-4 shrink-0 text-[#1b4332]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {place.blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#efeae2] px-3 py-1 text-xs font-medium text-[#5e5a54]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Sidebar: Stay & Booking Details */}
          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-[#e7e2d9] bg-white p-6 shadow-xs">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#1b4332] uppercase">
                Stay Details
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium text-[#171614]">
                {place.name}
              </h3>

              <div className="mt-4 flex items-start gap-2.5 border-b border-[#efeae2] pb-4 text-sm text-[#5e5a54]">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9a5b25]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <div>
                  <p className="font-medium text-[#171614]">
                    {place.location.city}, {place.location.district}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#6d685f]">
                    {place.location.address}
                  </p>
                </div>
              </div>

              {/* Amenities */}
              <div className="mt-4">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#6d685f] uppercase">
                  Amenities
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {place.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="rounded-lg border border-[#e7e2d9] bg-[#faf9f6] px-2.5 py-1 text-xs font-medium text-[#3b3833]"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="mt-6 space-y-2.5">
                {place.website ? (
                  <a
                    href={place.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#1b4332] px-5 text-sm font-medium text-[#faf9f6] transition-colors hover:bg-[#143326]"
                  >
                    Visit Official Website &amp; Book
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M7 17 17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </a>
                ) : (
                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-center text-xs leading-relaxed text-amber-900">
                    Direct website not listed for this property. Contact our
                    partner desk via Login to request availability.
                  </div>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-full border border-[#dfd9ce] text-xs font-semibold text-[#4a4640] transition-colors hover:bg-[#f3f0ea]"
                >
                  Back to All Stories
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>,
    document.body
  );
}
