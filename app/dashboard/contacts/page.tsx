"use client";

import { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  ContactQuality,
  ContactStatus,
  deleteContact,
  fetchCrmContacts,
  selectCrmContacts,
  selectCrmTeamMembers,
  updateContact,
} from "@/redux/features/myFunction";
import { useToast } from "@/components/ToastProvider";
import ContactModal from "@/components/dashboard/crm/ContactModal";

const QUALITY_BADGE: Record<ContactQuality, string> = {
  Hot: "bg-[#ffe4e6] text-[#be123c]",
  Warm: "bg-[#ffedd5] text-[#c2410c]",
  Cold: "bg-[#e0f2fe] text-[#0369a1]",
};

const STATUS_BADGE: Record<ContactStatus, string> = {
  Open: "bg-[#d1fae5] text-[#047857]",
  Booked: "bg-[#dcfce7] text-[#15803d]",
  Closed: "bg-[#f1f5f9] text-[#475569]",
};

export default function ContactsPage() {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const contacts = useAppSelector(selectCrmContacts);
  const teamMembers = useAppSelector(selectCrmTeamMembers);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [qualityFilter, setQualityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [userFilter, setUserFilter] = useState("All");
  const [sourceFilter, setSourceFilter] = useState("All");

  useEffect(() => {
    dispatch(fetchCrmContacts());
  }, [dispatch]);

  const sources = useMemo(
    () => ["All", ...Array.from(new Set(contacts.map((c) => c.source)))],
    [contacts]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return contacts.filter((c) => {
      if (qualityFilter !== "All" && c.quality !== qualityFilter) return false;
      if (statusFilter !== "All" && c.status !== statusFilter) return false;
      if (userFilter !== "All" && c.assignedTo !== userFilter) return false;
      if (sourceFilter !== "All" && c.source !== sourceFilter) return false;
      if (
        q &&
        !`${c.name} ${c.phone} ${c.destination} ${c.source}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [contacts, search, qualityFilter, statusFilter, userFilter, sourceFilter]);

  const statCards = [
    {
      label: "Today",
      value: contacts.filter((c) => c.periodBucket === "Today").length,
      sub: "Assigned today",
      border: "border-[#bfdbfe]",
      color: "text-[#2563eb]",
    },
    {
      label: "Yesterday",
      value: contacts.filter((c) => c.periodBucket === "Yesterday").length,
      sub: "Assigned yesterday",
      border: "border-[#bbf7d0]",
      color: "text-[#059669]",
    },
    {
      label: "Last 7 days",
      value: contacts.filter((c) =>
        ["Today", "Yesterday", "Last 7 days"].includes(c.periodBucket)
      ).length,
      sub: "Assigned this week",
      border: "border-[#fde68a]",
      color: "text-[#d97706]",
    },
    {
      label: "Hot",
      value: contacts.filter((c) => c.quality === "Hot").length,
      sub: "High interest",
      border: "border-[#fecdd3]",
      color: "text-[#e11d48]",
    },
    {
      label: "Warm",
      value: contacts.filter((c) => c.quality === "Warm").length,
      sub: "Interested",
      border: "border-[#fed7aa]",
      color: "text-[#ea580c]",
    },
    {
      label: "Cold",
      value: contacts.filter((c) => c.quality === "Cold").length,
      sub: "Low interest",
      border: "border-[#bae6fd]",
      color: "text-[#0284c7]",
    },
    {
      label: "Scheduled calls",
      value: contacts.filter((c) => c.hasScheduledCall).length,
      sub: "0 overdue · 2 today",
      border: "border-[#c7d2fe]",
      color: "text-[#4f46e5]",
    },
    {
      label: "Closed",
      value: contacts.filter((c) => c.status === "Closed").length,
      sub: "Marked closed",
      border: "border-[#e2e8f0]",
      color: "text-[#475569]",
    },
  ];

  return (
    <div className="space-y-5">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#0f172a]">
            All Contacts
          </h1>
          <p className="text-xs font-medium text-[#64748b]">
            Showing {filtered.length} of {contacts.length} verified contacts
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              showToast("Contact CSV import coming soon.", "info")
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
            + Add contact
          </button>
        </div>
      </div>

      {/* 8 KPI Cards (2 rows of 4) */}
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className={`rounded-2xl border bg-white p-4 shadow-xs ${card.border}`}
          >
            <p className={`text-xs font-bold ${card.color}`}>{card.label}</p>
            <p className="mt-2 text-2xl font-extrabold text-[#0f172a]">
              {card.value}
            </p>
            <p className="mt-0.5 text-[11px] text-[#64748b]">{card.sub}</p>
          </div>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative min-w-[240px] flex-1">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, phone, email"
            className="h-10 w-full rounded-full border border-[#cbd5e1] bg-white px-4 text-xs text-[#0f172a] placeholder:text-[#94a3b8] shadow-xs focus:border-[#2563eb] focus:outline-none"
          />
        </div>

        <select
          value={qualityFilter}
          onChange={(e) => setQualityFilter(e.target.value)}
          className="h-10 cursor-pointer rounded-full border border-[#cbd5e1] bg-white px-4 text-xs font-semibold text-[#334155] shadow-xs"
        >
          <option value="All">Quality: All</option>
          <option value="Hot">Hot</option>
          <option value="Warm">Warm</option>
          <option value="Cold">Cold</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 cursor-pointer rounded-full border border-[#cbd5e1] bg-white px-4 text-xs font-semibold text-[#334155] shadow-xs"
        >
          <option value="All">Status: All</option>
          <option value="Open">Open</option>
          <option value="Booked">Booked</option>
          <option value="Closed">Closed</option>
        </select>

        <select
          value={userFilter}
          onChange={(e) => setUserFilter(e.target.value)}
          className="h-10 cursor-pointer rounded-full border border-[#cbd5e1] bg-white px-4 text-xs font-semibold text-[#334155] shadow-xs"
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
          className="h-10 cursor-pointer rounded-full border border-[#cbd5e1] bg-white px-4 text-xs font-semibold text-[#334155] shadow-xs"
        >
          {sources.map((src) => (
            <option key={src} value={src}>
              {src === "All" ? "All sources" : src}
            </option>
          ))}
        </select>
      </div>

      {/* Contacts Card Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((contact) => (
          <article
            key={contact.id}
            className={`rounded-2xl border bg-white p-4 shadow-[0_6px_20px_-14px_rgba(15,23,42,0.16)] transition-all hover:shadow-md ${
              contact.quality === "Hot"
                ? "border-[#fecdd3]"
                : contact.quality === "Warm"
                  ? "border-[#fed7aa]"
                  : "border-[#bfdbfe]"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2.5">
                <input
                  type="checkbox"
                  aria-label={`Select ${contact.name}`}
                  className="h-4 w-4 rounded border-[#cbd5e1] accent-[#2563eb]"
                />
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#d1fae5] text-sm font-bold text-[#047857]">
                  {contact.name.charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#1d4ed8]">
                    {contact.name}
                  </p>
                  <p className="truncate text-[11px] text-[#64748b]">
                    Assigned to {contact.assignedTo} · {contact.assignedAgo}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <select
                  aria-label={`Quality for ${contact.name}`}
                  value={contact.quality}
                  onChange={(e) => {
                    const next = e.target.value as ContactQuality;
                    dispatch(updateContact({ id: contact.id, quality: next }));
                    showToast(`${contact.name} set to ${next}`, "success");
                  }}
                  className={`cursor-pointer rounded-full border-0 px-2.5 py-1 text-[11px] font-bold focus:outline-none ${QUALITY_BADGE[contact.quality]}`}
                >
                  <option value="Hot">Hot</option>
                  <option value="Warm">Warm</option>
                  <option value="Cold">Cold</option>
                </select>
                <button
                  type="button"
                  aria-label={`Delete ${contact.name}`}
                  onClick={() => {
                    dispatch(deleteContact(contact.id));
                    showToast(`Removed ${contact.name}`, "info");
                  }}
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#94a3b8] hover:bg-rose-50 hover:text-rose-600"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-3.5 py-2.5">
              <span className="text-sm font-bold text-[#0f172a]">
                {contact.phone}
              </span>
              <div className="flex items-center gap-1.5">
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  aria-label={`Call ${contact.name}`}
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
                    showToast(`Opening chat with ${contact.name}`, "info")
                  }
                  aria-label={`Message ${contact.name}`}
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

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#eef2f7] px-2.5 py-1 text-[11px] font-semibold text-[#334155]">
                {contact.destination || "No destination"}
              </span>
              <span className="rounded-full bg-[#f1f5f9] px-2.5 py-1 text-[11px] font-semibold text-[#475569]">
                {contact.source}
              </span>
              <button
                type="button"
                onClick={() => {
                  const nextStatus: ContactStatus =
                    contact.status === "Open"
                      ? "Booked"
                      : contact.status === "Booked"
                        ? "Closed"
                        : "Open";
                  dispatch(
                    updateContact({ id: contact.id, status: nextStatus })
                  );
                }}
                className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-bold ${STATUS_BADGE[contact.status]}`}
              >
                {contact.status}
              </button>
            </div>
          </article>
        ))}
      </div>

      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
