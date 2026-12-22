"use client";

import Link from "next/link";
import { PlaceBlog } from "@/redux/features/myFunction";

interface PartnerHotelsStripProps {
  places: PlaceBlog[];
  onSelectPlace: (place: PlaceBlog) => void;
}

export default function PartnerHotelsStrip({
  places,
  onSelectPlace,
}: PartnerHotelsStripProps) {
  if (places.length === 0) return null;

  return (
    <section
      id="partners"
      className="border-y border-[#e7e2d9] bg-[#f3f0ea]/70 py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9a5b25] uppercase">
              Verified Publishers
            </p>
            <h2 className="mt-1 font-serif text-3xl font-medium tracking-tight text-[#171614]">
              Partner Hotels &amp; Resorts
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#5e5a54]">
              Every property below contributes original destination guides and
              verified stay experiences directly to LieArkJourney.
            </p>
          </div>
          <Link
            href="/login"
            className="inline-flex h-10 w-fit shrink-0 items-center gap-2 rounded-full border border-[#1b4332]/30 bg-white px-5 text-xs font-semibold text-[#1b4332] transition-colors hover:bg-[#1b4332] hover:text-white"
          >
            Hotel Partner Login
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {places.map((place) => (
            <button
              key={place.id}
              type="button"
              onClick={() => onSelectPlace(place)}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[#e2dcd1] bg-white p-5 text-left transition-all hover:border-[#1b4332]/40 hover:shadow-md"
            >
              <div>
                <span className="text-[10px] font-semibold tracking-[0.16em] text-[#9a5b25] uppercase">
                  {place.location.city}
                </span>
                <h3 className="mt-1.5 font-serif text-lg leading-snug font-medium text-[#171614] transition-colors group-hover:text-[#1b4332]">
                  {place.name}
                </h3>
                <p className="mt-1 text-xs text-[#6d685f]">{place.category}</p>
              </div>
              <p className="mt-4 flex items-center gap-1 text-[11px] font-semibold text-[#1b4332]">
                Read dispatch
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  &rarr;
                </span>
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
