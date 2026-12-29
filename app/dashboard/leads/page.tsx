"use client";

import { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  LeadStatus,
  deleteLead,
  fetchCrmLeads,
  selectCrmLeads,
  selectCrmTeamMembers,
  updateLeadStatus,
} from "@/redux/features/myFunction";
import { useToast } from "@/components/ToastProvider";
import LeadModal from "@/components/dashboard/crm/LeadModal";

const LEAD_STATUS_BADGE: Record<LeadStatus, string> = {
  Open: "bg-[#dbeafe] text-[#1d4ed8]",
  Verified: "bg-[#d1fae5] text-[#047857]",
  Booked: "bg-[#dcfce7] text-[#15803d]",
  Closed: "bg-[#ffe4e6] text-[#be123c]",
};

const LEAD_STATUSES: LeadStatus[] = ["Open", "Verified", "Booked", "Closed"];

export default function LeadsPage() {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const leads = useAppSelector(selectCrmLeads);
  const teamMembers = useAppSelector(selectCrmTeamMembers);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [userFilter, setUserFilter] = useState("All");
  const [sourceFilter, setSourceFilter] = useState("All");
  const [destFilter, setDestFilter] = useState("All");

  useEffect(() => {
    dispatch(fetchCrmLeads());
  }, [dispatch]);

  const sources = useMemo(
    () => ["All", ...Array.from(new Set(leads.map((l) => l.source)))],
    [leads]
  );
  const destinations = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(leads.map((l) => l.destination).filter(Boolean))
      ),
    ],
    [leads]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((lead) => {
      if (statusFilter !== "All" && lead.status !== statusFilter) return false;
      if (userFilter !== "All" && lead.assignedTo !== userFilter) return false;
      if (sourceFilter !== "All" && lead.source !== sourceFilter) return false;
      if (destFilter !== "All" && lead.destination !== destFilter) return false;
      if (
        q &&
        !`${lead.name} ${lead.phone} ${lead.destination} ${lead.source}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [leads, search, statusFilter, userFilter, sourceFilter, destFilter]);

  const stats = [
    {
      label: "Today",
      value: leads.filter((l) => l.periodBucket === "Today").length,
      sub: "Leads assigned today",
      border: "border-[#bfdbfe]",
      labelColor: "text-[#2563eb]",
    },
    {
      label: "Yesterday",
      value: leads.filter((l) => l.periodBucket === "Yesterday").length,
      sub: "Assigned yesterday",
      border: "border-[#bbf7d0]",
      labelColor: "text-[#059669]",
    },
    {
      label: "Last 7 days",
      value: leads.filter((l) =>
        ["Today", "Yesterday", "Last 7 days"].includes(l.periodBucket)
      ).length,
      sub: "Assigned this week",
      border: "border-[#fde68a]",
      labelColor: "text-[#d97706]",
    },
    {
      label: "This month",
      value: leads.length,
      sub: "Assigned this month",
      border: "border-[#a7f3d0]",
      labelColor: "text-[#047857]",
    },
    {
      label: "Scheduled calls",
      value: leads.filter((l) => l.hasScheduledCall).length,
      sub: "0 overdue · 2 today",
      border: "border-[#c7d2fe]",
      labelColor: "text-[#4f46e5]",
    },
    {
      label: "Closed",
      value: leads.filter((l) => l.status === "Closed").length,
      sub: "Closed before verifying",
      border: "border-[#fecdd3]",
      labelColor: "text-[#e11d48]",
    },
  ];

  return (
    <div className="space-y-5">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#0f172a]">
            All Leads
          </h1>
          <p className="text-xs font-medium text-[#64748b]">
            Showing {filtered.length} of {leads.length} records
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              showToast("CSV lead import will be connected soon.", "info")
            }
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-[#cbd5e1] bg-white px-4 text-xs font-bold text-[#0f172a] shadow-xs hover:bg-[#f8fafc]"
          >
            ↑ Import
          </button>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563eb] via-[#3b82f6] to-[#4f46e5] px-5 text-xs font-bold text-white shadow-[0_8px_18px_-8px_rgba(37,99,235,0.65)] transition-all hover:brightness-105"
          >
            + Add lead
          </button>
        </div>
      </div>

      {/* 6 KPI Stat Cards */}
      <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3 lg:grid-cols-6">
        {stats.map((s) => (
          <div
            key={s.label}
            className={`rounded-2xl border bg-white p-4 shadow-xs ${s.border}`}
          >
            <p className={`text-xs font-bold ${s.labelColor}`}>{s.label}</p>
            <p className="mt-2 text-2xl font-extrabold text-[#0f172a]">
              {s.value}
            </p>
            <p className="mt-0.5 text-[11px] text-[#64748b]">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative min-w-[240px] flex-1">
          <svg
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#94a3b8]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, phone, email"
            className="h-10 w-full rounded-full border border-[#cbd5e1] bg-white pr-4 pl-10 text-xs text-[#0f172a] placeholder:text-[#94a3b8] shadow-xs focus:border-[#2563eb] focus:outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 cursor-pointer rounded-full border border-[#cbd5e1] bg-white px-4 text-xs font-semibold text-[#334155] shadow-xs focus:border-[#2563eb] focus:outline-none"
        >
          <option value="All">Status: All</option>
          {LEAD_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>

        <select
          value={userFilter}
          onChange={(e) => setUserFilter(e.target.value)}
          className="h-10 cursor-pointer rounded-full border border-[#cbd5e1] bg-white px-4 text-xs font-semibold text-[#334155] shadow-xs focus:border-[#2563eb] focus:outline-none"
        >
          <option value="All">All users</option>
          {teamMembers.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>

        <select
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value)}
          className="h-10 cursor-pointer rounded-full border border-[#cbd5e1] bg-white px-4 text-xs font-semibold text-[#334155] shadow-xs focus:border-[#2563eb] focus:outline-none"
        >
          {sources.map((src) => (
            <option key={src} value={src}>
              {src === "All" ? "All sources" : src}
            </option>
          ))}
        </select>

        <select
          value={destFilter}
          onChange={(e) => setDestFilter(e.target.value)}
          className="h-10 cursor-pointer rounded-full border border-[#cbd5e1] bg-white px-4 text-xs font-semibold text-[#334155] shadow-xs focus:border-[#2563eb] focus:outline-none"
        >
          {destinations.map((d) => (
            <option key={d} value={d}>
              {d === "All" ? "All destinations" : d}
            </option>
          ))}
        </select>
      </div>

      {/* Lead Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((lead) => {
          const isClosed = lead.status === "Closed";
          return (
            <article
              key={lead.id}
              className={`rounded-2xl border bg-white p-4 shadow-[0_6px_20px_-14px_rgba(15,23,42,0.16)] transition-all hover:shadow-md ${
                isClosed
                  ? "border-[#fecdd3]"
                  : lead.status === "Booked"
                    ? "border-[#bbf7d0]"
                    : "border-[#bfdbfe]"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <input
                    type="checkbox"
                    aria-label={`Select ${lead.name}`}
                    className="h-4 w-4 rounded border-[#cbd5e1] accent-[#2563eb]"
                  />
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#dbeafe] text-sm font-bold text-[#1d4ed8]">
                    {lead.name.charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#1d4ed8]">
                      {lead.name}
                    </p>
                    <p className="truncate text-[11px] text-[#64748b]">
                      Assigned to {lead.assignedTo} · {lead.assignedAgo}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <select
                    aria-label={`Status for ${lead.name}`}
                    value={lead.status}
                    onChange={(e) => {
                      const next = e.target.value as LeadStatus;
                      dispatch(updateLeadStatus({ id: lead.id, status: next }));
                      showToast(`${lead.name} marked ${next}`, "success");
                    }}
                    className={`cursor-pointer rounded-full border-0 px-2.5 py-1 text-[11px] font-bold focus:outline-none ${LEAD_STATUS_BADGE[lead.status]}`}
                  >
                    {LEAD_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    aria-label={`Delete ${lead.name}`}
                    onClick={() => {
                      dispatch(deleteLead(lead.id));
                      showToast(`Removed lead ${lead.name}`, "info");
                    }}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#94a3b8] hover:bg-rose-50 hover:text-rose-600"
                  >
                    ×
                  </button>
                </div>
              </div>

              {/* Phone Row */}
              <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-3.5 py-2.5">
                <span className="text-sm font-bold text-[#0f172a]">
                  {lead.phone}
                </span>
                <div className="flex items-center gap-1.5">
                  <a
                    href={`tel:${lead.phone.replace(/\s+/g, "")}`}
                    aria-label={`Call ${lead.name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#bfdbfe] bg-[#eff6ff] text-[#2563eb] hover:bg-[#dbeafe]"
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72" />
                    </svg>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      showToast(`Opening chat with ${lead.name}`, "info")
                    }
                    aria-label={`Message ${lead.name}`}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#bbf7d0] bg-[#ecfdf5] text-[#059669] hover:bg-[#d1fae5]"
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Footer Pills */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#eef2f7] px-2.5 py-1 text-[11px] font-semibold text-[#334155]">
                  {lead.destination || "No destination"}
                </span>
                <span className="rounded-full bg-[#f1f5f9] px-2.5 py-1 text-[11px] font-semibold text-[#475569]">
                  Source: {lead.source}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      <LeadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
