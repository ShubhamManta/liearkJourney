"use client";

import Image from "next/image";
import Link from "next/link";
import { useAppSelector } from "@/redux/hooks";
import { selectDashboard } from "@/redux/features/dashboardSlice";
import { selectAllPlaces } from "@/redux/features/myFunction";
import StatusPill from "@/components/dashboard/StatusPill";

export default function DocumentsPage() {
  const { documents, searchQuery } = useAppSelector(selectDashboard);
  const places = useAppSelector(selectAllPlaces);

  const q = searchQuery.trim().toLowerCase();
  const filteredDocs = q
    ? documents.filter((d) =>
        `${d.title} ${d.hotelName} ${d.category}`.toLowerCase().includes(q)
      )
    : documents;

  return (
    <div className="animate-fade-up space-y-7">
      {/* Documents Panel */}
      <section className="rounded-[20px] border border-[#dcd6cc] bg-white p-6 shadow-[0_6px_24px_-12px_rgba(23,22,20,0.12)] sm:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#ebe6dd] pb-4">
          <div>
            <h2 className="text-lg font-bold text-[#171614] sm:text-xl">
              Invoices &amp; Property Documents
            </h2>
            <p className="mt-0.5 text-xs text-[#787269]">
              Contracts, compliance certificates, and editorial drafts
            </p>
          </div>
          <span className="rounded-full border border-[#c8dbd0] bg-[#edf3ef] px-3.5 py-1 text-xs font-semibold text-[#1b4332] shadow-xs">
            {filteredDocs.length} files
          </span>
        </div>

        <div className="space-y-2.5">
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#e6e1d8] bg-[#faf9f6] p-4 shadow-xs transition-all hover:border-[#c8dbd0] hover:bg-white hover:shadow-sm"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-xs font-bold ${
                    doc.category === "Invoice"
                      ? "border-[#c8dbd0] bg-[#edf3ef] text-[#1b4332]"
                      : doc.category === "Blog Draft"
                        ? "border-[#e6d1b3] bg-[#fbf3ea] text-[#9a5b25]"
                        : "border-[#dcd6cc] bg-[#efebe3] text-[#4a4640]"
                  }`}
                >
                  {doc.category === "Blog Draft" ? "MD" : "PDF"}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#171614]">
                    {doc.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#787269]">
                    {doc.hotelName} · {doc.category} · {doc.size} · Updated{" "}
                    {doc.updatedAt}
                  </p>
                </div>
              </div>
              <StatusPill status={doc.status} />
            </div>
          ))}
        </div>
      </section>

      {/* Published Partner Hotel Blogs */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#171614] sm:text-xl">
              Published Hotel Blogs ({places.length})
            </h2>
            <p className="mt-0.5 text-xs text-[#787269]">
              Synced live from your Redux `blogs` slice
            </p>
          </div>
          <Link
            href="/"
            className="rounded-full bg-[#1b4332] px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#143326]"
          >
            Open Live Portal &rarr;
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((place) => (
            <div
              key={place.id}
              className="overflow-hidden rounded-[18px] border border-[#dcd6cc] bg-white shadow-[0_6px_22px_-10px_rgba(23,22,20,0.12)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(23,22,20,0.18)]"
            >
              <div className="relative aspect-[16/9] border-b border-[#ebe6dd]">
                <Image
                  src={place.image}
                  alt={place.name}
                  fill
                  unoptimized={/^https?:\/\//i.test(place.image)}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <span className="rounded-full border border-[#c8dbd0] bg-[#edf3ef] px-2.5 py-0.5 text-[10px] font-semibold text-[#1b4332]">
                  {place.place}
                </span>
                <h3 className="mt-2 line-clamp-1 text-sm font-bold text-[#171614]">
                  {place.blog.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#787269]">{place.name}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
