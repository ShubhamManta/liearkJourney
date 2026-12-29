"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  DateRangePreset,
  fetchCrmDashboard,
  markAllCrmNotificationsRead,
  selectAuth,
  selectCrm,
  setCrmDateRange,
  toggleCrmAttendance,
  toggleCrmChecklistItem,
} from "@/redux/features/myFunction";
import { useToast } from "@/components/ToastProvider";

const DATE_RANGES: DateRangePreset[] = [
  "Today",
  "Last 7 days",
  "This month",
  "Last month",
  "Custom",
];

type InsightTab = "sources" | "destinations" | "whyClosed";

export default function DashboardOverview() {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const crm = useAppSelector(selectCrm);
  const auth = useAppSelector(selectAuth);
  const [insightTab, setInsightTab] = useState<InsightTab>("sources");

  useEffect(() => {
    if (crm.status === "idle") {
      dispatch(fetchCrmDashboard());
    }
  }, [dispatch, crm.status]);

  const userName =
    (auth.user && typeof auth.user.name === "string" && auth.user.name) ||
    "LieArk Team Member";

  const totalLeadsBar = crm.leadsPerDay.reduce((sum, p) => sum + p.count, 0);
  const maxBar = Math.max(...crm.leadsPerDay.map((p) => p.count), 1);

  const activeInsights = crm.insights[insightTab];
  const maxInsight = Math.max(...activeInsights.map((i) => i.count), 1);

  const doneChecklist = crm.checklist.filter((c) => c.done).length;
  const checklistPct = crm.checklist.length
    ? Math.round((doneChecklist / crm.checklist.length) * 100)
    : 0;

  const todayCalls = crm.calls.slice(0, 3);
  const pendingCalls = crm.calls.filter((c) => !c.done).length;

  const seatPct = Math.round((crm.teamSeatsUsed / crm.teamSeatsTotal) * 100);

  const handleAttendance = () => {
    const nextLabel = crm.attendance.checkedIn ? "Checked out" : "Checked in";
    dispatch(toggleCrmAttendance());
    showToast(`${nextLabel} successfully`, "success");
  };

  return (
    <div className="space-y-6">
      {/* Greeting Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563eb] via-[#3b82f6] to-[#4f46e5] text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.65)]">
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="12 2 19 21 12 17 5 21 12 2" />
            </svg>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-extrabold tracking-tight text-[#0f172a]">
                LieArk
              </h1>
              <span className="rounded-full bg-gradient-to-r from-[#d1fae5] to-[#a7f3d0] px-2.5 py-0.5 text-[11px] font-bold text-[#047857]">
                Manager
              </span>
            </div>
            <p className="text-xs font-medium text-[#64748b]">
              Welcome back, {userName} &rsaquo;
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {DATE_RANGES.map((range) => {
            const active = crm.dateRange === range;
            return (
              <button
                key={range}
                type="button"
                onClick={() => dispatch(setCrmDateRange(range))}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold shadow-xs transition-all ${
                  active
                    ? "border-transparent bg-gradient-to-r from-[#2563eb] to-[#4f46e5] text-white shadow-[0_6px_16px_-6px_rgba(37,99,235,0.65)]"
                    : "border-[#e2e8f0] bg-white/90 text-[#475569] hover:border-[#93c5fd] hover:text-[#1d4ed8]"
                }`}
              >
                {range}
              </button>
            );
          })}
        </div>
      </div>

      {/* Free Trial Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#f5d87e]/80 bg-gradient-to-r from-[#fffbeb] via-[#fef9e7] to-[#fef3c7] px-5 py-3 shadow-[0_6px_18px_-12px_rgba(245,158,11,0.35)]">
        <div className="flex items-center gap-2.5 text-sm text-[#0f172a]">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#fbbf24] to-[#f59e0b] text-white shadow-xs">
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="5" />
              <path d="M8.5 13 7 22l5-3 5 3-1.5-9" />
            </svg>
          </span>
          <span>
            Free trial: <strong>{crm.trialDaysLeft} days left</strong> ·{" "}
            <span className="text-xs text-[#92400e]">{crm.dateRangeLabel}</span>
          </span>
        </div>
        <button
          type="button"
          onClick={() =>
            showToast("Billing & subscription plans opening soon.", "info")
          }
          className="cursor-pointer rounded-full bg-gradient-to-r from-[#f59e0b] to-[#ea580c] px-4 py-1.5 text-xs font-bold text-white shadow-sm transition-all hover:brightness-105"
        >
          Subscribe
        </button>
      </div>

      {/* Deep Ocean Gradient Attendance Hero Card */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#091a33] via-[#0f2c59] to-[#1e3a8a] p-6 text-white shadow-[0_22px_45px_-20px_rgba(15,34,57,0.7)] sm:p-7">
        {/* Decorative ambient glow orbs */}
        <div className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-[#38bdf8]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-[#6366f1]/25 blur-3xl" />

        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#93c5fd] backdrop-blur-sm">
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
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight">Attendance</h2>
              <p className="text-xs text-[#bfdbfe]">
                Office time {crm.attendance.officeTime} ·{" "}
                {crm.attendance.shiftDuration}
              </p>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-sm ${
              crm.attendance.checkedIn
                ? "border-[#34d399]/30 bg-[#065f46]/60 text-[#6ee7b7]"
                : "border-[#fb7185]/30 bg-[#881337]/50 text-[#fecdd3]"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                crm.attendance.checkedIn ? "bg-[#34d399]" : "bg-[#fb7185]"
              }`}
            />
            {crm.attendance.status}
          </span>
        </div>

        <div className="relative mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex-1 space-y-2.5">
            <p className="text-sm font-medium text-white/95">
              {crm.attendance.checkedIn
                ? `Checked in today at ${crm.attendance.checkedInAt}. Have a productive day!`
                : "You have not checked in yet."}
            </p>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  crm.attendance.checkedIn
                    ? "w-1/3 bg-gradient-to-r from-[#34d399] to-[#2dd4bf]"
                    : "w-0"
                }`}
              />
            </div>
            <Link
              href="/dashboard/calendar"
              className="inline-block text-xs font-semibold text-[#93c5fd] hover:text-white hover:underline"
            >
              Open attendance &amp; calendar &rsaquo;
            </Link>
          </div>

          <button
            type="button"
            onClick={handleAttendance}
            className={`inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl px-6 text-xs font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 ${
              crm.attendance.checkedIn
                ? "bg-gradient-to-r from-rose-500 to-pink-600"
                : "bg-gradient-to-r from-[#3b82f6] via-[#2563eb] to-[#06b6d4]"
            }`}
          >
            {crm.attendance.checkedIn ? "Check out" : "Check in"}
          </button>
        </div>
      </section>

      {/* 4 Primary Gradient KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Link
          href="/dashboard/leads"
          className="group rounded-2xl border border-[#bfdbfe] bg-gradient-to-br from-white via-[#f8fbff] to-[#eff6ff] p-5 shadow-[0_10px_28px_-18px_rgba(37,99,235,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-16px_rgba(37,99,235,0.4)]"
        >
          <p className="text-xs font-bold text-[#2563eb]">Leads</p>
          <p className="mt-2.5 text-3xl font-extrabold text-[#0f172a]">28</p>
          <p className="mt-1 text-xs font-medium text-[#64748b]">
            +22% vs prior 7d
          </p>
        </Link>
        <Link
          href="/dashboard/contacts"
          className="group rounded-2xl border border-[#bae6fd] bg-gradient-to-br from-white via-[#f5fcff] to-[#e0f2fe] p-5 shadow-[0_10px_28px_-18px_rgba(2,132,199,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-16px_rgba(2,132,199,0.4)]"
        >
          <p className="text-xs font-bold text-[#0284c7]">Contacts verified</p>
          <p className="mt-2.5 text-3xl font-extrabold text-[#0f172a]">22</p>
          <p className="mt-1 text-xs font-medium text-[#64748b]">79% verified</p>
        </Link>
        <Link
          href="/dashboard/bookings"
          className="group rounded-2xl border border-[#a7f3d0] bg-gradient-to-br from-white via-[#f3fdf8] to-[#ecfdf5] p-5 shadow-[0_10px_28px_-18px_rgba(5,150,105,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-16px_rgba(5,150,105,0.4)]"
        >
          <p className="text-xs font-bold text-[#059669]">Booked</p>
          <p className="mt-2.5 text-3xl font-extrabold text-[#0f172a]">7</p>
          <p className="mt-1 text-xs font-medium text-[#64748b]">25% booked</p>
        </Link>
        <div className="rounded-2xl border border-[#fecdd3] bg-gradient-to-br from-white via-[#fff7f8] to-[#ffe4e6] p-5 shadow-[0_10px_28px_-18px_rgba(225,29,72,0.32)]">
          <p className="text-xs font-bold text-[#be123c]">Closed</p>
          <p className="mt-2.5 text-3xl font-extrabold text-[#0f172a]">3</p>
          <p className="mt-1 text-xs font-medium text-[#64748b]">3 closed</p>
        </div>
      </div>

      {/* Module Hub Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Link
          href="/dashboard/packages"
          className="group flex flex-col justify-between rounded-2xl border border-[#c7d2fe] bg-gradient-to-br from-white via-[#f7f8ff] to-[#eef2ff] p-5 shadow-[0_10px_24px_-16px_rgba(79,70,229,0.28)] transition-all hover:-translate-y-0.5 hover:border-[#818cf8]"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4f46e5] to-[#2563eb] text-white shadow-sm">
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
            <span className="text-lg text-[#6366f1] transition-transform group-hover:translate-x-1">
              &rarr;
            </span>
          </div>
          <div className="mt-4">
            <h3 className="text-sm font-extrabold text-[#0f172a]">
              Packages, day library &amp; hotels
            </h3>
            <p className="mt-1 text-xs text-[#64748b]">
              Destinations, reusable days, city tiers &amp; JSON import
            </p>
          </div>
        </Link>

        <Link
          href="/dashboard/users"
          className="group flex flex-col justify-between rounded-2xl border border-[#bfdbfe] bg-gradient-to-br from-white via-[#f5f9ff] to-[#eff6ff] p-5 shadow-[0_10px_24px_-16px_rgba(37,99,235,0.28)] transition-all hover:-translate-y-0.5 hover:border-[#60a5fa]"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#0ea5e9] text-white shadow-sm">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                aria-hidden="true"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
              </svg>
            </span>
            <span className="text-lg text-[#2563eb] transition-transform group-hover:translate-x-1">
              &rarr;
            </span>
          </div>
          <div className="mt-4">
            <h3 className="text-sm font-extrabold text-[#0f172a]">
              Team &amp; roles
            </h3>
            <p className="mt-1 text-xs text-[#64748b]">
              Manage staff, managers &amp; attendance sync
            </p>
          </div>
        </Link>

        <Link
          href="/dashboard/documents"
          className="group flex flex-col justify-between rounded-2xl border border-[#a7f3d0] bg-gradient-to-br from-white via-[#f3fdf8] to-[#ecfdf5] p-5 shadow-[0_10px_24px_-16px_rgba(16,185,129,0.28)] transition-all hover:-translate-y-0.5 hover:border-[#34d399]"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#059669] to-[#14b8a6] text-white shadow-sm">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                aria-hidden="true"
              >
                <rect x="2" y="6" width="20" height="12" rx="2" />
                <circle cx="12" cy="12" r="2" />
              </svg>
            </span>
            <span className="text-lg text-[#059669] transition-transform group-hover:translate-x-1">
              &rarr;
            </span>
          </div>
          <div className="mt-4">
            <h3 className="text-sm font-extrabold text-[#0f172a]">
              Salary &amp; payroll
            </h3>
            <p className="mt-1 text-xs text-[#64748b]">
              Set monthly pay, deduct absent days &amp; mark paid
            </p>
          </div>
        </Link>
      </div>

      {/* Follow-ups Bar */}
      <Link
        href="/dashboard/calls"
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#c7d2fe] bg-gradient-to-r from-white via-[#f5f7ff] to-[#eef2ff] px-5 py-4 shadow-xs transition-all hover:border-[#818cf8]"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#6366f1] to-[#4f46e5] text-white shadow-xs">
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
          </span>
          <div>
            <h3 className="text-sm font-bold text-[#0f172a]">Follow-ups</h3>
            <p className="text-xs text-[#64748b]">
              {crm.followUpsPending} pending this period
            </p>
          </div>
        </div>
        <span className="rounded-full bg-gradient-to-r from-[#4f46e5] to-[#2563eb] px-3.5 py-1 text-xs font-bold text-white shadow-xs">
          {crm.followUpsPending} / {crm.followUpsTotal}
        </span>
      </Link>

      {/* Leads per day + Lead insights */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Bar Chart Card */}
        <section className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_12px_32px_-20px_rgba(15,23,42,0.18)] sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#eff6ff] to-[#dbeafe] text-[#2563eb]">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M12 20V10M18 20V4M6 20v-4" />
                </svg>
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-[#0f172a]">
                  Leads per day
                </h3>
                <p className="text-xs text-[#64748b]">2026-11-27 to 2026-12-03</p>
              </div>
            </div>
            <span className="rounded-full border border-[#bfdbfe] bg-gradient-to-r from-[#eff6ff] to-[#e0f2fe] px-3 py-1 text-xs font-bold text-[#1d4ed8]">
              {totalLeadsBar} total
            </span>
          </div>

          <div className="mt-6 grid grid-cols-7 gap-2.5 sm:gap-4">
            {crm.leadsPerDay.map((point) => {
              const heightPct = Math.round((point.count / maxBar) * 100);
              return (
                <div
                  key={point.day}
                  className="flex flex-col items-center gap-2"
                >
                  <span className="text-xs font-bold text-[#334155]">
                    {point.count}
                  </span>
                  <div className="flex h-36 w-5 items-end overflow-hidden rounded-full bg-gradient-to-b from-[#eff6ff] to-[#dbeafe] sm:w-6">
                    <div
                      className="w-full rounded-full bg-gradient-to-t from-[#1d4ed8] via-[#2563eb] to-[#60a5fa] shadow-inner transition-all duration-500"
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-[#64748b]">
                    {point.day}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Lead Insights Card */}
        <section className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_12px_32px_-20px_rgba(15,23,42,0.18)] sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#ecfdf5] to-[#d1fae5] text-[#059669]">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2v10h10" />
              </svg>
            </span>
            <div>
              <h3 className="text-sm font-extrabold text-[#0f172a]">
                Lead insights
              </h3>
              <p className="text-xs text-[#64748b]">
                Sources, destinations &amp; closure reasons
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 rounded-xl bg-[#f1f5f9] p-1">
            {(
              [
                { id: "sources", label: "Sources" },
                { id: "destinations", label: "Destinations" },
                { id: "whyClosed", label: "Why closed" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setInsightTab(tab.id)}
                className={`cursor-pointer rounded-lg py-1.5 text-xs font-semibold transition-all ${
                  insightTab === tab.id
                    ? "bg-white text-[#1d4ed8] shadow-xs"
                    : "text-[#64748b] hover:text-[#0f172a]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-5 space-y-4">
            {activeInsights.map((item) => {
              const pct = Math.round((item.count / maxInsight) * 100);
              return (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold text-[#0f172a]">
                    <span>{item.label}</span>
                    <span>{item.count}</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#eef2f7]">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${pct}%`,
                        background: `linear-gradient(90deg, ${item.color}, ${item.color}cc)`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Team Performance */}
      <section className="rounded-2xl border border-[#fde68a] bg-gradient-to-br from-white via-[#fffdf7] to-[#fffbeb] p-5 shadow-[0_12px_32px_-20px_rgba(245,158,11,0.22)] sm:p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#fbbf24] to-[#f59e0b] text-white shadow-xs">
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="5" />
              <path d="M8.5 13 7 22l5-3 5 3-1.5-9" />
            </svg>
          </span>
          <div>
            <h3 className="text-sm font-extrabold text-[#0f172a]">
              Team performance
            </h3>
            <p className="text-xs text-[#64748b]">
              Conversion &amp; booking breakdown
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {crm.teamPerformance.map((member) => (
            <div
              key={member.id}
              className="rounded-2xl border border-[#e2e8f0] bg-white p-4 shadow-xs"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#4f46e5] text-sm font-bold text-white shadow-xs">
                    {member.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#0f172a]">
                      {member.name}
                    </p>
                    <p className="text-xs text-[#64748b]">
                      Conversion {member.conversionPct}%
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                    member.rating === "Excellent"
                      ? "bg-[#d1fae5] text-[#047857]"
                      : "bg-[#dbeafe] text-[#1d4ed8]"
                  }`}
                >
                  {member.rating}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-2 border-t border-[#f1f5f9] pt-3 text-center">
                <div>
                  <p className="text-sm font-extrabold text-[#0f172a]">
                    {member.leads}
                  </p>
                  <p className="text-[11px] text-[#64748b]">Leads</p>
                </div>
                <div>
                  <p className="text-sm font-extrabold text-[#059669]">
                    {member.verified}
                  </p>
                  <p className="text-[11px] text-[#64748b]">Verified</p>
                </div>
                <div>
                  <p className="text-sm font-extrabold text-[#2563eb]">
                    {member.booked}
                  </p>
                  <p className="text-[11px] text-[#64748b]">Booked</p>
                </div>
                <div>
                  <p className="text-sm font-extrabold text-[#e11d48]">
                    {member.closed}
                  </p>
                  <p className="text-[11px] text-[#64748b]">Closed</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom 2x2 Grid */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Get Started Checklist */}
        <section className="rounded-2xl border border-[#a7f3d0] bg-gradient-to-br from-white via-[#f7fdfa] to-[#ecfdf5]/70 p-5 shadow-xs sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#059669] to-[#10b981] text-white shadow-xs">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-[#0f172a]">
                  Get started
                </h3>
                <p className="text-xs text-[#64748b]">
                  Workspace setup checklist
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-[#047857]">
              {doneChecklist} of {crm.checklist.length} done
            </span>
          </div>

          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#d1fae5]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#059669] to-[#14b8a6] transition-all duration-300"
              style={{ width: `${checklistPct}%` }}
            />
          </div>

          <div className="mt-4 space-y-2.5">
            {crm.checklist.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => dispatch(toggleCrmChecklistItem(item.id))}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-colors ${
                  item.done
                    ? "border-[#bbf7d0] bg-[#ecfdf5] text-[#047857] line-through"
                    : "border-[#e2e8f0] bg-white text-[#0f172a] hover:bg-[#f8fafc]"
                }`}
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                    item.done
                      ? "border-[#059669] bg-[#059669] text-white"
                      : "border-[#94a3b8]"
                  }`}
                >
                  {item.done ? "✓" : ""}
                </span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* My Calls Today */}
        <section className="rounded-2xl border border-[#bfdbfe] bg-gradient-to-br from-white via-[#f8fbff] to-[#eff6ff]/80 p-5 shadow-xs sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#4f46e5] text-white shadow-xs">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72" />
                </svg>
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-[#0f172a]">
                  My calls today
                </h3>
                <p className="text-xs text-[#64748b]">
                  {pendingCalls} pending · {crm.calls.length} scheduled
                </p>
              </div>
            </div>
            <Link
              href="/dashboard/calls"
              className="text-xs font-bold text-[#2563eb] hover:underline"
            >
              All calls
            </Link>
          </div>

          <div className="mt-4 space-y-2.5">
            {todayCalls.map((call) => (
              <div
                key={call.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#e2e8f0] bg-white px-4 py-3 shadow-xs"
              >
                <div className="min-w-0">
                  <p
                    className={`truncate text-sm font-bold ${
                      call.done
                        ? "text-[#64748b] line-through"
                        : "text-[#0f172a]"
                    }`}
                  >
                    {call.customerName}
                  </p>
                  <p className="truncate text-xs text-[#64748b]">
                    {call.packageName} · {call.time}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[#334155]">
                    {call.phone}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold ${
                    call.done
                      ? "bg-[#d1fae5] text-[#047857]"
                      : call.bucket === "Overdue"
                        ? "bg-[#ffe4e6] text-[#be123c]"
                        : "bg-[#fef3c7] text-[#b45309]"
                  }`}
                >
                  {call.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Your Plan */}
        <section className="rounded-2xl border border-[#c7d2fe] bg-gradient-to-br from-white via-[#f7f8ff] to-[#eef2ff]/80 p-5 shadow-xs sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#6366f1] to-[#4f46e5] text-white shadow-xs">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                </svg>
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-[#0f172a]">
                  Your plan
                </h3>
                <p className="text-xs text-[#64748b]">
                  LieArk Tourism workspace
                </p>
              </div>
            </div>
            <span className="rounded-full bg-[#dbeafe] px-3 py-1 text-[11px] font-bold text-[#1d4ed8]">
              Free trial
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-3.5 shadow-xs">
              <p className="text-[11px] text-[#64748b]">Trial ends</p>
              <p className="mt-1 text-base font-extrabold text-[#0f172a]">
                {crm.trialEndsDate}
              </p>
            </div>
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-3.5 shadow-xs">
              <p className="text-[11px] text-[#64748b]">Team seats</p>
              <p className="mt-1 text-base font-extrabold text-[#0f172a]">
                {crm.teamSeatsUsed} of {crm.teamSeatsTotal}
              </p>
            </div>
          </div>

          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#e0e7ff]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2563eb] to-[#4f46e5]"
              style={{ width: `${seatPct}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-[#64748b]">
            {crm.teamSeatsTotal - crm.teamSeatsUsed} seats left in your plan
          </p>

          <button
            type="button"
            onClick={() =>
              showToast("Billing & renewal panel opening soon.", "info")
            }
            className="mt-4 w-full cursor-pointer rounded-xl border border-[#bfdbfe] bg-white py-2.5 text-xs font-bold text-[#2563eb] shadow-xs transition-colors hover:bg-[#eff6ff]"
          >
            Billing and renewal &rsaquo;
          </button>
        </section>

        {/* Recent Notifications */}
        <section className="rounded-2xl border border-[#fed7aa] bg-gradient-to-br from-white via-[#fffaf5] to-[#fff7ed] p-5 shadow-xs sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#fb923c] to-[#ea580c] text-white shadow-xs">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </span>
              <h3 className="text-sm font-extrabold text-[#0f172a]">
                Recent notifications
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                dispatch(markAllCrmNotificationsRead());
                showToast("All notifications marked as read", "success");
              }}
              className="cursor-pointer text-xs font-bold text-[#ea580c] hover:underline"
            >
              Mark all read
            </button>
          </div>

          <div className="mt-4 space-y-2.5">
            {crm.notifications.map((notif) => (
              <div
                key={notif.id}
                className={`flex items-start gap-3 rounded-xl border px-4 py-3 shadow-xs ${
                  notif.read
                    ? "border-[#e2e8f0] bg-white"
                    : "border-[#fed7aa] bg-white"
                }`}
              >
                <span
                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                    notif.tone === "green"
                      ? "bg-[#10b981]"
                      : notif.tone === "amber"
                        ? "bg-[#f59e0b]"
                        : "bg-[#2563eb]"
                  }`}
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#0f172a]">
                    {notif.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748b]">
                    {notif.detail}
                  </p>
                  <p className="mt-1 text-[10px] font-medium text-[#94a3b8]">
                    {notif.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
