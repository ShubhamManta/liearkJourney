"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  deleteCityHotels,
  deleteDestination,
  deleteLibraryDay,
  fetchCrmPackages,
  importPackagesJson,
  selectCrmCityHotels,
  selectCrmDayLibrary,
  selectCrmDestinations,
  toggleCityActive,
  toggleDestinationActive,
} from "@/redux/features/myFunction";
import { useToast } from "@/components/ToastProvider";
import {
  NewCityModal,
  NewDayModal,
  NewDestinationModal,
} from "@/components/dashboard/crm/PackageModals";

type HubTab = "destinations" | "days" | "cities" | "import";

const SAMPLE_JSON = JSON.stringify(
  {
    destinations: [
      {
        name: "Kashmir",
        description: "Srinagar houseboats, Gulmarg gondola & Pahalgam meadows.",
        packageCount: 3,
        active: true,
      },
    ],
  },
  null,
  2
);

export default function PackagesPage() {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const destinations = useAppSelector(selectCrmDestinations);
  const dayLibrary = useAppSelector(selectCrmDayLibrary);
  const cityHotels = useAppSelector(selectCrmCityHotels);

  const [tab, setTab] = useState<HubTab>("destinations");
  const [daySearch, setDaySearch] = useState("");
  const [dayCity, setDayCity] = useState("All");
  const [jsonInput, setJsonInput] = useState(SAMPLE_JSON);
  const [jsonError, setJsonError] = useState<string | null>(null);

  const [destModalOpen, setDestModalOpen] = useState(false);
  const [dayModalOpen, setDayModalOpen] = useState(false);
  const [cityModalOpen, setCityModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchCrmPackages());
  }, [dispatch]);

  const dayCities = useMemo(
    () => ["All", ...Array.from(new Set(dayLibrary.map((d) => d.city)))],
    [dayLibrary]
  );

  const filteredDays = useMemo(() => {
    const q = daySearch.trim().toLowerCase();
    return dayLibrary.filter((d) => {
      if (dayCity !== "All" && d.city !== dayCity) return false;
      if (
        q &&
        !`${d.title} ${d.description} ${d.city}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [dayLibrary, daySearch, dayCity]);

  const headingTitle =
    tab === "destinations"
      ? "Packages"
      : tab === "days"
        ? "Day library"
        : tab === "cities"
          ? "Cities & hotels"
          : "Import JSON";

  const handleImport = () => {
    setJsonError(null);
    try {
      const parsed = JSON.parse(jsonInput);
      dispatch(importPackagesJson(parsed));
      showToast("JSON imported into Packages store!", "success");
      setTab("destinations");
    } catch {
      setJsonError("Invalid JSON. Please check your syntax and try again.");
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            aria-label="Back to dashboard"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#cbd5e1] bg-white text-[#334155] shadow-xs hover:bg-[#f8fafc]"
          >
            &larr;
          </Link>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#0f172a]">
            {headingTitle}
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          {tab === "destinations" && (
            <>
              <button
                type="button"
                onClick={() => setTab("import")}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#cbd5e1] bg-white px-4 text-xs font-bold text-[#0f172a] shadow-xs hover:bg-[#f8fafc]"
              >
                &lt;&gt; Import JSON
              </button>
              <button
                type="button"
                onClick={() => setDestModalOpen(true)}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563eb] via-[#3b82f6] to-[#4f46e5] px-5 text-xs font-bold text-white shadow-[0_8px_18px_-8px_rgba(37,99,235,0.65)] transition-all hover:brightness-105"
              >
                + New campaign
              </button>
            </>
          )}
          {tab === "days" && (
            <button
              type="button"
              onClick={() => setDayModalOpen(true)}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563eb] via-[#3b82f6] to-[#4f46e5] px-5 text-xs font-bold text-white shadow-[0_8px_18px_-8px_rgba(37,99,235,0.65)] transition-all hover:brightness-105"
            >
              + New day
            </button>
          )}
          {tab === "cities" && (
            <button
              type="button"
              onClick={() => setCityModalOpen(true)}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563eb] via-[#3b82f6] to-[#4f46e5] px-5 text-xs font-bold text-white shadow-[0_8px_18px_-8px_rgba(37,99,235,0.65)] transition-all hover:brightness-105"
            >
              + New city
            </button>
          )}
        </div>
      </div>

      {/* Sub-navigation Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: "destinations", label: "Destinations & packages" },
            { id: "days", label: "Day library" },
            { id: "cities", label: "Cities & hotels" },
            { id: "import", label: "Import JSON" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold shadow-xs transition-all ${
              tab === item.id
                ? "border-transparent bg-gradient-to-r from-[#2563eb] to-[#4f46e5] text-white shadow-[0_6px_14px_-6px_rgba(37,99,235,0.65)]"
                : "border-[#cbd5e1] bg-white text-[#334155] hover:border-[#93c5fd]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Destinations & Packages */}
      {tab === "destinations" && (
        <div className="grid gap-4 md:grid-cols-2">
          {destinations.map((dest) => (
            <article
              key={dest.id}
              className="flex flex-col rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_6px_20px_-14px_rgba(15,23,42,0.14)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#2563eb]">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      aria-hidden="true"
                    >
                      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                    </svg>
                  </span>
                  <div>
                    <h2 className="text-base font-extrabold text-[#0f172a]">
                      {dest.name}
                    </h2>
                    <p className="text-xs text-[#64748b]">
                      {dest.packageCount} prebuilt packages
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                    dest.active
                      ? "bg-[#d1fae5] text-[#047857]"
                      : "bg-[#f1f5f9] text-[#64748b]"
                  }`}
                >
                  {dest.active ? "Active" : "Paused"}
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#475569]">
                {dest.description}
              </p>

              {dest.coverImage && (
                <div className="mt-3">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1 text-[11px] font-medium text-[#475569]">
                    Cover: {dest.coverImage}
                  </span>
                </div>
              )}

              <div className="mt-auto flex items-center justify-between border-t border-[#f1f5f9] pt-4">
                <button
                  type="button"
                  onClick={() => dispatch(toggleDestinationActive(dest.id))}
                  className="flex cursor-pointer items-center gap-2.5 text-xs font-bold text-[#0f172a]"
                >
                  <span
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                      dest.active ? "bg-[#0f766e]" : "bg-[#cbd5e1]"
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
                        dest.active ? "translate-x-4.5" : "translate-x-1"
                      }`}
                    />
                  </span>
                  Staff can pick it
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${dest.name}`}
                  onClick={() => {
                    dispatch(deleteDestination(dest.id));
                    showToast(`Removed ${dest.name}`, "info");
                  }}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#fecdd3] bg-[#fff1f2] text-rose-600 hover:bg-rose-100"
                >
                  ×
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Tab 2: Day Library */}
      {tab === "days" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <input
              type="search"
              value={daySearch}
              onChange={(e) => setDaySearch(e.target.value)}
              placeholder="Search day title"
              className="h-10 min-w-[220px] flex-1 rounded-full border border-[#cbd5e1] bg-white px-4 text-xs shadow-xs focus:border-[#2563eb] focus:outline-none"
            />
            <select
              value={dayCity}
              onChange={(e) => setDayCity(e.target.value)}
              className="h-10 cursor-pointer rounded-full border border-[#cbd5e1] bg-white px-4 text-xs font-semibold text-[#334155] shadow-xs"
            >
              {dayCities.map((c) => (
                <option key={c} value={c}>
                  {c === "All" ? "All cities" : c}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-3.5">
            {filteredDays.map((day) => (
              <article
                key={day.id}
                className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-extrabold text-[#0f172a]">
                      {day.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-[#64748b]">
                      {day.description}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#d1fae5] px-3 py-1 text-[11px] font-bold text-[#047857]">
                    Ready
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 text-xs">
                  <div>
                    <p className="text-[10px] text-[#64748b]">City</p>
                    <p className="font-bold text-[#0f172a]">{day.city}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#64748b]">Meal plan</p>
                    <p className="font-bold text-[#0f172a]">{day.mealPlan}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#64748b]">In packages</p>
                    <p className="font-bold text-[#2563eb]">{day.inPackages}</p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] text-[#64748b]">
                  <span>Reusable across packages</span>
                  <button
                    type="button"
                    onClick={() => {
                      dispatch(deleteLibraryDay(day.id));
                      showToast(`Deleted ${day.title}`, "info");
                    }}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#fecdd3] bg-[#fff1f2] text-rose-600 hover:bg-rose-100"
                  >
                    ×
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Cities & Hotels */}
      {tab === "cities" && (
        <div className="grid gap-4 md:grid-cols-2">
          {cityHotels.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eef2ff] text-[#4f46e5]">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M3 7v11M21 18v-5a2 2 0 0 0-2-2H3M3 15h18" />
                    </svg>
                  </span>
                  <div>
                    <h2 className="text-sm font-extrabold text-[#0f172a]">
                      {item.city}
                    </h2>
                    <p className="text-[11px] text-[#64748b]">
                      {item.libraryDays} library{" "}
                      {item.libraryDays === 1 ? "day" : "days"}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#eff6ff] px-3 py-1 text-[11px] font-bold text-[#2563eb]">
                  {item.libraryDays} days
                </span>
              </div>

              <div className="mt-4 divide-y divide-[#f1f5f9] rounded-xl border border-[#e2e8f0] bg-[#fcfdff] px-4">
                {item.tiers.map((row) => (
                  <div
                    key={row.tier}
                    className="flex items-center justify-between py-2 text-xs"
                  >
                    <span className="text-[#64748b]">{row.tier}</span>
                    <span className="font-bold text-[#0f172a]">
                      {row.hotelName}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => dispatch(toggleCityActive(item.id))}
                  className="flex cursor-pointer items-center gap-2 text-xs font-bold text-[#0f172a]"
                >
                  <span
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                      item.active ? "bg-[#0f766e]" : "bg-[#cbd5e1]"
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
                        item.active ? "translate-x-4.5" : "translate-x-1"
                      }`}
                    />
                  </span>
                  Active
                </button>
                <button
                  type="button"
                  onClick={() => {
                    dispatch(deleteCityHotels(item.id));
                    showToast(`Removed ${item.city}`, "info");
                  }}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#fecdd3] bg-[#fff1f2] text-rose-600 hover:bg-rose-100"
                >
                  ×
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Tab 4: Import JSON */}
      {tab === "import" && (
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-xs">
          <h2 className="text-base font-extrabold text-[#0f172a]">
            Import destinations, day library, or cities JSON
          </h2>
          <p className="mt-1 text-xs text-[#64748b]">
            Paste a JSON payload containing <code>destinations</code>,{" "}
            <code>dayLibrary</code>, and/or <code>cityHotels</code> arrays.
          </p>

          {jsonError && (
            <p className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {jsonError}
            </p>
          )}

          <textarea
            rows={10}
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            className="mt-4 w-full rounded-xl border border-[#cbd5e1] bg-[#f8fafc] p-4 font-mono text-xs text-[#0f172a] focus:border-[#2563eb] focus:bg-white focus:outline-none"
          />

          <div className="mt-4 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setJsonInput(SAMPLE_JSON)}
              className="h-10 cursor-pointer rounded-xl border border-[#cbd5e1] px-4 text-xs font-bold text-[#334155]"
            >
              Reset sample
            </button>
            <button
              type="button"
              onClick={handleImport}
              className="h-10 cursor-pointer rounded-xl bg-[#2563eb] px-5 text-xs font-bold text-white hover:bg-[#1d4ed8]"
            >
              Import JSON
            </button>
          </div>
        </div>
      )}

      <NewDestinationModal
        isOpen={destModalOpen}
        onClose={() => setDestModalOpen(false)}
      />
      <NewDayModal
        isOpen={dayModalOpen}
        onClose={() => setDayModalOpen(false)}
      />
      <NewCityModal
        isOpen={cityModalOpen}
        onClose={() => setCityModalOpen(false)}
      />
    </div>
  );
}
