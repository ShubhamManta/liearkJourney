"use client";

import Image from "next/image";
import { PlaceBlog } from "@/redux/features/myFunction";

interface BlogCardProps {
  place: PlaceBlog;
  onReadStory: (place: PlaceBlog) => void;
}

export default function BlogCard({ place, onReadStory }: BlogCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e7e2d9] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d5cec0] hover:shadow-[0_18px_40px_-24px_rgba(23,22,20,0.35)]">
      {/* Cover Image */}
      <button
        type="button"
        onClick={() => onReadStory(place)}
        className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#ece8e0] text-left focus:outline-none"
      >
        <Image
          src={place.image}
          alt={`${place.name} — ${place.blog.title}`}
          fill
          unoptimized={/^https?:\/\//i.test(place.image)}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5">
          <span className="rounded-full bg-[#faf9f6]/95 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#1b4332] uppercase shadow-xs">
            {place.propertyType}
          </span>
        </div>
        <span className="absolute bottom-3 left-3.5 inline-flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          <svg
            className="h-3 w-3"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {[place.location.city, place.location.state].filter(Boolean).join(", ")}
        </span>
      </button>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium">
          <span className="truncate tracking-wide text-[#9a5b25] uppercase">
            {place.category}
          </span>
        </div>

        <h3
          onClick={() => onReadStory(place)}
          className="mt-2.5 cursor-pointer font-serif text-[1.4rem] leading-[1.22] font-medium tracking-tight text-[#171614] transition-colors group-hover:text-[#1b4332]"
        >
          {place.blog.title}
        </h3>

        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#5e5a54]">
          {place.blog.excerpt}
        </p>

        {/* Publisher Property Meta */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {place.blog.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#f3f0ea] px-2.5 py-0.5 text-[11px] font-medium text-[#5e5a54]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer Row */}
        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-3 border-t border-[#efeae2] pt-4">
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[#171614]">
                {place.name}
              </p>
              <p className="truncate text-[11px] text-[#787269]">
                {place.amenities.slice(0, 3).join(" · ")}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onReadStory(place)}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[#1b4332]/8 px-3.5 py-1.5 text-xs font-semibold text-[#1b4332] transition-colors hover:bg-[#1b4332] hover:text-[#faf9f6]"
            >
              Read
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
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
