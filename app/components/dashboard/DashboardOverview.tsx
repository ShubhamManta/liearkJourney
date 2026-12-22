"use client";

import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  selectDashboard,
  setRevenueRange,
} from "@/redux/features/dashboardSlice";
import { selectAllPlaces } from "@/redux/features/myFunction";
import AnimatedCounter from "./AnimatedCounter";
import StatusPill from "./StatusPill";
import WeeklyRevenueChart from "./WeeklyRevenueChart";
import InquiriesBreakdownChart from "./InquiriesBreakdownChart";
import InquiryTrendChart from "./InquiryTrendChart";

export default function DashboardOverview() {
  const dispatch = useAppDispatch();
  const {
    darkMode,
    searchQuery,
    revenueRange,
    weeklyRevenue,
    monthlyRevenue,
    bookings,
    inquiries,
    upcomingEvents,
  } = useAppSelector(selectDashboard);
  const places = useAppSelector(selectAllPlaces);

  const q = searchQuery.trim().toLowerCase();
  const filteredBookings = q
    ? bookings.filter((b) =>
        `${b.guestName} ${b.invoice} ${b.hotelName} ${b.status}`
          .toLowerCase()
          .includes(q)
      )
    : bookings;

  const activeRevenueData =
    revenueRange === "7d" ? weeklyRevenue : monthlyRevenue;

  const totalRevenue = bookings
    .filter((b) => b.status !== "Cancelled")
    .reduce((sum, b) => sum + b.amount, 0);
  const paidCount = bookings.filter((b) => b.status === "Paid").length;
  const checkedInCount = bookings.filter(
    (b) => b.status === "Checked In"
  ).length;
  const pendingBookings = bookings.filter((b) => b.status === "Pending");
  const pendingAmount = pendingBookings.reduce((sum, b) => sum + b.amount, 0);
  const openInquiriesCount = inquiries.filter(
    (i) => i.status !== "Resolved"
  ).length;
  const unreadInquiriesCount = inquiries.filter(
    (i) => i.status === "Unread"
  ).length;

  return (
    <div className="space-y-6">
      {/* Row 1: 4 Signature KPI Cards (Reference Style) */}
      <section
        aria-label="Key metrics"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {/* KPI 1 — Electric Lime Highlight */}
        <div
          className="animate-fade-up flex flex-col justify-between rounded-[24px] bg-[#dcf763] p-6 text-[#181726] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          style={{ animationDelay: "0ms" }}
        >
          <p className="text-xs font-semibold text-[#181726]/75">Occupancy</p>
          <p className="mt-3 text-4xl font-bold tracking-tight">
            <AnimatedCounter value={84} suffix="%" />
          </p>
          <p className="mt-2 text-xs font-medium text-[#181726]/75">
            76 of 90 rooms · {places.length} partner hotels
          </p>
        </div>

        {/* KPI 2 — Soft Neutral */}
        <div
          className={`animate-fade-up flex flex-col justify-between rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
            darkMode ? "border border-white/8 bg-[#1b1b29]" : "bg-[#f4f5f7]"
          }`}
          style={{ animationDelay: "60ms" }}
        >
          <p
            className={`text-xs font-semibold ${
              darkMode ? "text-zinc-400" : "text-[#6f7384]"
            }`}
          >
            Total inquiries
          </p>
          <p className="mt-3 text-4xl font-bold tracking-tight">
            <AnimatedCounter value={inquiries.length + 138} />
          </p>
          <p
            className={`mt-2 text-xs font-medium ${
              darkMode ? "text-zinc-400" : "text-[#6f7384]"
            }`}
          >
            {unreadInquiriesCount} unread · {openInquiriesCount} awaiting reply
          </p>
        </div>

        {/* KPI 3 — Soft Neutral */}
        <div
          className={`animate-fade-up flex flex-col justify-between rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
            darkMode ? "border border-white/8 bg-[#1b1b29]" : "bg-[#f4f5f7]"
          }`}
          style={{ animationDelay: "120ms" }}
        >
          <p
            className={`text-xs font-semibold ${
              darkMode ? "text-zinc-400" : "text-[#6f7384]"
            }`}
          >
            Bookings revenue
          </p>
          <p className="mt-3 text-4xl font-bold tracking-tight">
            <AnimatedCounter value={totalRevenue + 29200} prefix="$" />
          </p>
          <p className="mt-2 text-xs font-semibold text-emerald-600">
            +14% vs last month · {bookings.length} active orders
          </p>
        </div>

        {/* KPI 4 — Deep Obsidian Contrast */}
        <div
          className={`animate-fade-up flex flex-col justify-between rounded-[24px] p-6 text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${
            darkMode
              ? "border border-[#dcf763]/30 bg-[#0d0d14]"
              : "bg-[#181726]"
          }`}
          style={{ animationDelay: "180ms" }}
        >
          <p className="text-xs font-semibold text-zinc-400">
            Pending invoices &amp; stays
          </p>
          <p className="mt-3 text-4xl font-bold tracking-tight text-white">
            <AnimatedCounter value={pendingBookings.length} />
          </p>
          <p className="mt-2 text-xs font-medium text-[#dcf763]">
            ${pendingAmount.toLocaleString()} due · {upcomingEvents.length}{" "}
            upcoming items
          </p>
        </div>
      </section>

      {/* Row 2: Weekly Revenue Chart + Recent Messages */}
      <section className="grid gap-5 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <WeeklyRevenueChart
            data={activeRevenueData}
            range={revenueRange}
            darkMode={darkMode}
            onRangeChange={(range) => dispatch(setRevenueRange(range))}
          />
        </div>

        <div
          className={`animate-fade-up flex flex-col rounded-[26px] p-6 sm:p-7 xl:col-span-5 ${
            darkMode ? "border border-white/8 bg-[#1b1b29]" : "bg-[#f4f5f7]"
          }`}
          style={{ animationDelay: "220ms" }}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
                Recent inquiries
              </h2>
              <p
                className={`mt-0.5 text-xs ${
                  darkMode ? "text-zinc-400" : "text-[#747888]"
                }`}
              >
                {unreadInquiriesCount} new guest messages today
              </p>
            </div>
            <Link
              href="/dashboard/messages"
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                darkMode
                  ? "bg-white/10 text-[#dcf763] hover:bg-white/15"
                  : "bg-white text-[#181726] shadow-xs hover:bg-[#181726] hover:text-[#dcf763]"
              }`}
            >
              View all
            </Link>
          </div>

          <div className="mt-5 space-y-2.5">
            {inquiries.slice(0, 4).map((inq) => (
              <Link
                key={inq.id}
                href="/dashboard/messages"
                className={`group flex items-center gap-3.5 rounded-2xl p-3 transition-all ${
                  darkMode
                    ? "bg-white/5 hover:bg-white/10"
                    : "bg-white hover:shadow-sm"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${inq.avatarColor}`}
                >
                  {inq.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-semibold">
                      {inq.guestName}
                    </p>
                    <span
                      className={`shrink-0 text-[11px] ${
                        darkMode ? "text-zinc-400" : "text-[#868a9a]"
                      }`}
                    >
                      {inq.time}
                    </span>
                  </div>
                  <p
                    className={`mt-0.5 truncate text-xs ${
                      darkMode ? "text-zinc-400" : "text-[#6c7080]"
                    }`}
                  >
                    {inq.preview}
                  </p>
                </div>
                {inq.status === "Unread" && (
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#dcf763] ring-2 ring-[#181726]/20" />
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Row 3: Pipeline Donut Chart + Inquiry-to-Booking Trend */}
      <section className="grid gap-5 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <InquiriesBreakdownChart
            confirmedCount={paidCount}
            inquiriesCount={openInquiriesCount}
            upcomingCount={upcomingEvents.length}
            checkedInCount={checkedInCount}
            darkMode={darkMode}
          />
        </div>
        <div className="xl:col-span-7">
          <InquiryTrendChart data={activeRevenueData} darkMode={darkMode} />
        </div>
      </section>

      {/* Row 4: Recent Bookings Table + Upcoming Things */}
      <section className="grid gap-5 xl:grid-cols-12">
        {/* Bookings Table */}
        <div
          className={`animate-fade-up rounded-[26px] p-6 sm:p-7 xl:col-span-8 ${
            darkMode ? "border border-white/8 bg-[#1b1b29]" : "bg-[#f4f5f7]"
          }`}
          style={{ animationDelay: "360ms" }}
        >
          <div className="mb-5 flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
                Recent bookings
              </h2>
              <p
                className={`mt-0.5 text-xs ${
                  darkMode ? "text-zinc-400" : "text-[#747888]"
                }`}
              >
                Latest reservations &amp; invoices across partner hotels
              </p>
            </div>
            <Link
              href="/dashboard/bookings"
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                darkMode
                  ? "bg-white/10 text-[#dcf763] hover:bg-white/15"
                  : "bg-white text-[#181726] shadow-xs hover:bg-[#181726] hover:text-[#dcf763]"
              }`}
            >
              View all
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr
                  className={`border-b text-[11px] font-semibold tracking-wider uppercase ${
                    darkMode
                      ? "border-white/8 text-zinc-400"
                      : "border-[#e3e5ea] text-[#7c8090]"
                  }`}
                >
                  <th className="pb-3 pr-4">Guest</th>
                  <th className="pb-3 pr-4">Invoice</th>
                  <th className="pb-3 pr-4">Property</th>
                  <th className="pb-3 pr-4">Check-in</th>
                  <th className="pb-3 pr-4">Amount</th>
                  <th className="pb-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody
                className={`divide-y ${
                  darkMode ? "divide-white/6" : "divide-[#e8eaef]"
                }`}
              >
                {filteredBookings.slice(0, 5).map((booking) => (
                  <tr
                    key={booking.id}
                    className={`transition-colors ${
                      darkMode ? "hover:bg-white/4" : "hover:bg-white/75"
                    }`}
                  >
                    <td className="py-3.5 pr-4 font-semibold">
                      {booking.guestName}
                    </td>
                    <td
                      className={`py-3.5 pr-4 font-mono text-xs ${
                        darkMode ? "text-zinc-400" : "text-[#636776]"
                      }`}
                    >
                      {booking.invoice}
                    </td>
                    <td
                      className={`py-3.5 pr-4 text-xs ${
                        darkMode ? "text-zinc-300" : "text-[#4a4d59]"
                      }`}
                    >
                      {booking.hotelName}
                    </td>
                    <td
                      className={`py-3.5 pr-4 text-xs ${
                        darkMode ? "text-zinc-400" : "text-[#636776]"
                      }`}
                    >
                      {booking.checkIn}
                    </td>
                    <td className="py-3.5 pr-4 font-semibold tabular-nums">
                      ${booking.amount.toLocaleString()}
                    </td>
                    <td className="py-3.5 text-right">
                      <StatusPill
                        status={booking.status}
                        darkMode={darkMode}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredBookings.length === 0 && (
              <p className="py-8 text-center text-sm opacity-60">
                No bookings match &ldquo;{searchQuery}&rdquo;.
              </p>
            )}
          </div>
        </div>

        {/* Upcoming Things */}
        <div
          className={`animate-fade-up flex flex-col rounded-[26px] p-6 sm:p-7 xl:col-span-4 ${
            darkMode ? "border border-white/8 bg-[#1b1b29]" : "bg-[#f4f5f7]"
          }`}
          style={{ animationDelay: "400ms" }}
        >
          <div className="mb-5 flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
                Upcoming things
              </h2>
              <p
                className={`mt-0.5 text-xs ${
                  darkMode ? "text-zinc-400" : "text-[#747888]"
                }`}
              >
                Arrivals, events &amp; invoice reminders
              </p>
            </div>
            <Link
              href="/dashboard/calendar"
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                darkMode
                  ? "bg-white/10 text-[#dcf763] hover:bg-white/15"
                  : "bg-white text-[#181726] shadow-xs hover:bg-[#181726] hover:text-[#dcf763]"
              }`}
            >
              Calendar
            </Link>
          </div>

          <div className="space-y-3">
            {upcomingEvents.slice(0, 5).map((ev) => (
              <div
                key={ev.id}
                className={`flex items-start gap-3 rounded-2xl p-3.5 transition-all ${
                  darkMode
                    ? "bg-white/5 hover:bg-white/8"
                    : "bg-white hover:shadow-xs"
                }`}
              >
                <div
                  className={`flex min-w-[54px] flex-col items-center justify-center rounded-xl px-2 py-2 text-center ${
                    ev.type === "VIP Arrival"
                      ? "bg-[#dcf763] text-[#181726]"
                      : ev.type === "Invoice Due"
                        ? darkMode
                          ? "bg-amber-400/20 text-amber-300"
                          : "bg-amber-100 text-amber-900"
                        : darkMode
                          ? "bg-white/10 text-white"
                          : "bg-[#181726] text-white"
                  }`}
                >
                  <span className="text-[10px] font-bold uppercase leading-none">
                    {ev.dayLabel}
                  </span>
                  <span className="mt-1 text-[9px] opacity-80">{ev.time}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold">{ev.title}</p>
                  <p
                    className={`mt-0.5 truncate text-[11px] ${
                      darkMode ? "text-zinc-400" : "text-[#747888]"
                    }`}
                  >
                    {ev.hotelName}
                  </p>
                  {ev.guests && (
                    <span
                      className={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${
                        darkMode
                          ? "bg-white/8 text-zinc-300"
                          : "bg-[#f0f1f4] text-[#555966]"
                      }`}
                    >
                      {ev.guests}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
