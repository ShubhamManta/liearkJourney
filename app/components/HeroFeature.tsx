"use client";

import Image from "next/image";
import { PlaceBlog } from "@/redux/features/myFunction";

interface HeroFeatureProps {
  place: PlaceBlog | null;
  loading: boolean;
  onReadStory: (place: PlaceBlog) => void;
}

export default function HeroFeature({
  place,
  loading,
  onReadStory,
}: HeroFeatureProps) {
  if (loading) {
    return (
      <section
        id="featured"
        className="mx-auto max-w-7xl px-5 pt-10 pb-12 sm:px-8 sm:pt-14"
      >
        <div className="mb-8 space-y-3 text-center">
          <div className="mx-auto h-3 w-44 animate-pulse rounded-full bg-[#e7e2d9]" />
          <div className="mx-auto h-12 max-w-xl animate-pulse rounded-lg bg-[#e7e2d9]" />
        </div>
        <div className="grid overflow-hidden rounded-3xl border border-[#e7e2d9] bg-white lg:grid-cols-12">
          <div className="aspect-[16/10] animate-pulse bg-[#ece8e0] lg:col-span-7 lg:aspect-auto lg:min-h-[440px]" />
          <div className="flex flex-col justify-between gap-6 p-8 lg:col-span-5 lg:p-11">
            <div className="space-y-4">
              <div className="h-4 w-32 animate-pulse rounded-full bg-[#ece8e0]" />
              <div className="h-10 w-full animate-pulse rounded-lg bg-[#ece8e0]" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-[#ece8e0]" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-[#ece8e0]" />
            </div>
            <div className="h-11 w-40 animate-pulse rounded-full bg-[#ece8e0]" />
          </div>
        </div>
      </section>
    );
  }

  if (!place) return null;

  return (
    <section
      id="featured"
      className="mx-auto max-w-7xl px-5 pt-10 pb-10 sm:px-8 sm:pt-14"
    >
      {/* Editorial Issue Masthead */}
      <div className="mb-9 flex flex-col items-center text-center">
        <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#9a5b25] uppercase">
          <span className="h-px w-6 bg-[#9a5b25]/50" />
          The Himalayan Edition · Partner Dispatches
          <span className="h-px w-6 bg-[#9a5b25]/50" />
        </p>
        <h1 className="max-w-3xl font-serif text-4xl font-medium tracking-tight text-[#171614] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
          Stories from the stays that define mountain travel
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#5e5a54] sm:text-base">
          First-hand journals, seasonal guides, and curated escapes written by
          hotels and resorts across Himachal Pradesh and Uttarakhand.
        </p>
      </div>

      {/* Featured Lead Story Card */}
      <article className="group grid overflow-hidden rounded-3xl border border-[#e7e2d9] bg-white shadow-[0_14px_45px_-28px_rgba(23,22,20,0.35)] transition-shadow duration-300 hover:shadow-[0_22px_55px_-28px_rgba(23,22,20,0.45)] lg:grid-cols-12">
        <div
          onClick={() => onReadStory(place)}
          className="relative aspect-[16/10] cursor-pointer overflow-hidden bg-[#ece8e0] lg:col-span-7 lg:aspect-auto lg:min-h-[450px]"
        >
          <Image
            src={place.image}
            alt={`${place.name} — ${place.blog.title}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
          <div className="absolute top-5 left-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#faf9f6]/95 px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#1b4332] uppercase shadow-xs">
              Featured Dispatch
            </span>
            <span className="rounded-full bg-black/45 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
              {place.propertyType}
            </span>
          </div>
          <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between text-white">
            <div>
              <p className="text-[11px] font-medium tracking-[0.18em] text-white/80 uppercase">
                {place.location.city}, {place.location.state}
              </p>
              <p className="mt-0.5 font-serif text-lg font-medium">
                {place.name}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-5 lg:p-11">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#9a5b25]">
              <span>{place.category}</span>
              <span className="text-[#d6d0c4]">•</span>
              <span className="text-[#5e5a54]">{place.location.district}</span>
            </div>

            <h2
              onClick={() => onReadStory(place)}
              className="mt-4 cursor-pointer font-serif text-3xl leading-[1.16] font-medium tracking-tight text-[#171614] transition-colors group-hover:text-[#1b4332] sm:text-[2.1rem]"
            >
              {place.blog.title}
            </h2>

            <p className="mt-4 text-[15px] leading-relaxed text-[#5e5a54]">
              {place.blog.excerpt}
            </p>

            {/* Quick Highlights */}
            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 border-y border-[#efeae2] py-4">
              {place.highlights.slice(0, 4).map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs text-[#4a4640]"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1b4332]" />
                  <span className="truncate">{item}</span>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {place.blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#f3f0ea] px-2.5 py-1 text-[11px] font-medium text-[#5e5a54]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onReadStory(place)}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#1b4332] px-6 text-sm font-medium text-[#faf9f6] transition-all hover:bg-[#143326] active:scale-[0.98]"
            >
              Read Full Story
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
            {place.website && (
              <a
                href={place.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#d6d0c4] px-5 text-sm font-medium text-[#171614] transition-colors hover:border-[#1b4332]/40 hover:text-[#1b4332]"
              >
                Book Stay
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
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </article>
    </section>
  );
}
