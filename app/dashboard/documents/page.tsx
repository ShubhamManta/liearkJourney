"use client";

import Image from "next/image";
import Link from "next/link";
import { useAppSelector } from "@/redux/hooks";
import { selectDashboard } from "@/redux/features/dashboardSlice";
import { selectAllPlaces } from "@/redux/features/myFunction";
import StatusPill from "@/components/dashboard/StatusPill";

export default function DocumentsPage() {
  const { documents, darkMode, searchQuery } = useAppSelector(selectDashboard);
  const places = useAppSelector(selectAllPlaces);

  const q = searchQuery.trim().toLowerCase();
  const filteredDocs = q
    ? documents.filter((d) =>
        `${d.title} ${d.hotelName} ${d.category}`.toLowerCase().includes(q)
      )
    : documents;

  return (
    <div className="animate-fade-up space-y-7">
      {/* Documents Table */}
      <section
        className={`rounded-[26px] p-6 sm:p-7 ${
          darkMode ? "border border-white/8 bg-[#1b1b29]" : "bg-[#f4f5f7]"
        }`}
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold sm:text-xl">
              Invoices &amp; Property Documents
            </h2>
            <p className="mt-0.5 text-xs opacity-65">
              Contracts, compliance certificates, and editorial drafts
            </p>
          </div>
          <span className="rounded-full bg-[#dcf763] px-3.5 py-1 text-xs font-bold text-[#181726]">
            {filteredDocs.length} files
          </span>
        </div>

        <div className="space-y-2.5">
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4 transition-all ${
                darkMode
                  ? "bg-white/5 hover:bg-white/10"
                  : "bg-white hover:shadow-xs"
              }`}
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                    doc.category === "Invoice"
                      ? "bg-[#181726] text-[#dcf763]"
                      : doc.category === "Blog Draft"
                        ? "bg-[#dcf763] text-[#181726]"
                        : darkMode
                          ? "bg-white/10 text-white"
                          : "bg-[#eceef2] text-[#181726]"
                  }`}
                >
                  {doc.category === "Blog Draft" ? "MD" : "PDF"}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{doc.title}</p>
                  <p className="mt-0.5 text-xs opacity-65">
                    {doc.hotelName} · {doc.category} · {doc.size} · Updated{" "}
                    {doc.updatedAt}
                  </p>
                </div>
              </div>
              <StatusPill status={doc.status} darkMode={darkMode} />
            </div>
          ))}
        </div>
      </section>

      {/* Published Partner Hotel Blogs (linked from myFunction.ts Redux slice!) */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold sm:text-xl">
              Published Hotel Blogs ({places.length})
            </h2>
            <p className="mt-0.5 text-xs opacity-65">
              Synced live from your Redux `blogs` slice
            </p>
          </div>
          <Link
            href="/"
            className="rounded-full bg-[#181726] px-4 py-1.5 text-xs font-semibold text-[#dcf763] hover:opacity-90"
          >
            Open Live Portal &rarr;
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((place) => (
            <div
              key={place.id}
              className={`overflow-hidden rounded-2xl transition-all hover:-translate-y-0.5 hover:shadow-md ${
                darkMode
                  ? "border border-white/8 bg-[#1b1b29]"
                  : "bg-[#f4f5f7]"
              }`}
            >
              <div className="relative aspect-[16/9]">
                <Image
                  src={place.image}
                  alt={place.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <span className="rounded-full bg-[#dcf763] px-2.5 py-0.5 text-[10px] font-bold text-[#181726]">
                  {place.place}
                </span>
                <h3 className="mt-2 line-clamp-1 text-sm font-bold">
                  {place.blog.title}
                </h3>
                <p className="mt-0.5 text-xs opacity-65">{place.name}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
