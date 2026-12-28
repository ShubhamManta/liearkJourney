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
      {/* Row 1: 4 Bordered & Elevated KPI Cards */}
      <section
        aria-label="Key metrics"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {/* KPI 1 — Sage Highlight */}
        <div
          className="animate-fade-up flex flex-col justify-between rounded-[20px] border border-[#c8dbd0] bg-[#edf3ef] p-6 text-[#171614] shadow-[0_6px_22px_-10px_rgba(27,67,50,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(27,67,50,0.28)]"
          style={{ animationDelay: "0ms" }}
        >
          <p className="text-xs font-semibold tracking-wide text-[#1b4332] uppercase">
            Occupancy
          </p>
          <p className="mt-3 text-4xl font-bold tracking-tight text-[#171614]">
            <AnimatedCounter value={84} suffix="%" />
          </p>
          <p className="mt-2 border-t border-[#c8dbd0]/70 pt-2 text-xs font-medium text-[#3c5947]">
            76 of 90 rooms · {places.length} partner hotels
          </p>
        </div>

        {/* KPI 2 — Crisp White */}
        <div
          className="animate-fade-up flex flex-col justify-between rounded-[20px] border border-[#dcd6cc] bg-white p-6 text-[#171614] shadow-[0_6px_22px_-10px_rgba(23,22,20,0.1)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(23,22,20,0.16)]"
          style={{ animationDelay: "60ms" }}
        >
          <p className="text-xs font-semibold tracking-wide text-[#6e6961] uppercase">
            Total inquiries
          </p>
          <p className="mt-3 text-4xl font-bold tracking-tight">
            <AnimatedCounter value={inquiries.length + 138} />
          </p>
          <p className="mt-2 border-t border-[#ebe6dd] pt-2 text-xs font-medium text-[#787269]">
            {unreadInquiriesCount} unread · {openInquiriesCount} awaiting reply
          </p>
        </div>

        {/* KPI 3 — Crisp White */}
        <div
          className="animate-fade-up flex flex-col justify-between rounded-[20px] border border-[#dcd6cc] bg-white p-6 text-[#171614] shadow-[0_6px_22px_-10px_rgba(23,22,20,0.1)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(23,22,20,0.16)]"
          style={{ animationDelay: "120ms" }}
        >
          <p className="text-xs font-semibold tracking-wide text-[#6e6961] uppercase">
            Bookings revenue
          </p>
          <p className="mt-3 text-4xl font-bold tracking-tight">
            <AnimatedCounter value={totalRevenue + 29200} prefix="$" />
          </p>
          <p className="mt-2 border-t border-[#ebe6dd] pt-2 text-xs font-semibold text-[#1b4332]">
            +14% vs last month · {bookings.length} active orders
          </p>
        </div>

        {/* KPI 4 — Warm Cream */}
        <div
          className="animate-fade-up flex flex-col justify-between rounded-[20px] border border-[#e6d1b3] bg-[#fbf3ea] p-6 text-[#171614] shadow-[0_6px_22px_-10px_rgba(154,91,37,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(154,91,37,0.28)]"
          style={{ animationDelay: "180ms" }}
        >
          <p className="text-xs font-semibold tracking-wide text-[#9a5b25] uppercase">
            Pending invoices
          </p>
          <p className="mt-3 text-4xl font-bold tracking-tight text-[#171614]">
            <AnimatedCounter value={pendingBookings.length} />
          </p>
          <p className="mt-2 border-t border-[#e6d1b3]/80 pt-2 text-xs font-medium text-[#7a4b21]">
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
            onRangeChange={(range) => dispatch(setRevenueRange(range))}
          />
        </div>

        <div
          className="animate-fade-up flex flex-col rounded-[20px] border border-[#dcd6cc] bg-white p-6 shadow-[0_6px_24px_-12px_rgba(23,22,20,0.12)] transition-shadow duration-300 hover:shadow-[0_12px_30px_-14px_rgba(23,22,20,0.16)] sm:p-7 xl:col-span-5"
          style={{ animationDelay: "220ms" }}
        >
          <div className="flex items-center justify-between gap-2 border-b border-[#ebe6dd] pb-4">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-[#171614] sm:text-xl">
                Recent inquiries
              </h2>
              <p className="mt-0.5 text-xs text-[#787269]">
                {unreadInquiriesCount} new guest messages today
              </p>
            </div>
            <Link
              href="/dashboard/messages"
              className="rounded-full border border-[#dcd6cc] bg-[#faf9f6] px-3.5 py-1.5 text-xs font-semibold text-[#1b4332] shadow-xs transition-all hover:border-[#c8dbd0] hover:bg-[#edf3ef]"
            >
              View all
            </Link>
          </div>

          <div className="mt-4 space-y-2.5">
            {inquiries.slice(0, 4).map((inq) => (
              <Link
                key={inq.id}
                href="/dashboard/messages"
                className="group flex items-center gap-3.5 rounded-xl border border-[#e6e1d8] bg-[#faf9f6] p-3 shadow-xs transition-all hover:border-[#c8dbd0] hover:bg-white hover:shadow-sm"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/5 text-xs font-bold ${inq.avatarColor}`}
                >
                  {inq.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-semibold text-[#171614]">
                      {inq.guestName}
                    </p>
                    <span className="shrink-0 text-[11px] text-[#8a847b]">
                      {inq.time}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-[#6e6961]">
                    {inq.preview}
                  </p>
                </div>
                {inq.status === "Unread" && (
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#9a5b25]" />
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
          />
        </div>
        <div className="xl:col-span-7">
          <InquiryTrendChart data={activeRevenueData} />
        </div>
      </section>

      {/* Row 4: Recent Bookings Data Table + Upcoming Things */}
      <section className="grid gap-5 xl:grid-cols-12">
        {/* Bookings Data Table */}
        <div
          className="animate-fade-up overflow-hidden rounded-[20px] border border-[#dcd6cc] bg-white shadow-[0_6px_24px_-12px_rgba(23,22,20,0.12)] transition-shadow duration-300 hover:shadow-[0_12px_30px_-14px_rgba(23,22,20,0.16)] xl:col-span-8"
          style={{ animationDelay: "360ms" }}
        >
          <div className="flex items-center justify-between gap-2 border-b border-[#e6e1d8] px-6 py-5 sm:px-7">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-[#171614] sm:text-xl">
                Recent bookings
              </h2>
              <p className="mt-0.5 text-xs text-[#787269]">
                Latest reservations &amp; invoices across partner hotels
              </p>
            </div>
            <Link
              href="/dashboard/bookings"
              className="rounded-full border border-[#dcd6cc] bg-[#faf9f6] px-3.5 py-1.5 text-xs font-semibold text-[#1b4332] shadow-xs transition-all hover:border-[#c8dbd0] hover:bg-[#edf3ef]"
            >
              View all
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-[#e6e1d8] bg-[#f7f5f0]">
                <tr className="text-[11px] font-semibold tracking-wider text-[#6e6961] uppercase">
                  <th className="px-6 py-3">Guest</th>
                  <th className="px-4 py-3">Invoice</th>
                  <th className="px-4 py-3">Property</th>
                  <th className="px-4 py-3">Check-in</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-6 py-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ebe6dd]">
                {filteredBookings.slice(0, 5).map((booking) => (
                  <tr
                    key={booking.id}
                    className="transition-colors hover:bg-[#f5f8f6]"
                  >
                    <td className="px-6 py-3.5 font-semibold text-[#171614]">
                      {booking.guestName}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#6e6961]">
                      {booking.invoice}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#4a4640]">
                      {booking.hotelName}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#6e6961]">
                      {booking.checkIn}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#171614] tabular-nums">
                      ${booking.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <StatusPill status={booking.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredBookings.length === 0 && (
              <p className="py-8 text-center text-sm text-[#787269]">
                No bookings match &ldquo;{searchQuery}&rdquo;.
              </p>
            )}
          </div>
        </div>

        {/* Upcoming Things */}
        <div
          className="animate-fade-up flex flex-col rounded-[20px] border border-[#dcd6cc] bg-white p-6 shadow-[0_6px_24px_-12px_rgba(23,22,20,0.12)] transition-shadow duration-300 hover:shadow-[0_12px_30px_-14px_rgba(23,22,20,0.16)] sm:p-7 xl:col-span-4"
          style={{ animationDelay: "400ms" }}
        >
          <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#ebe6dd] pb-4">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-[#171614] sm:text-xl">
                Upcoming things
              </h2>
              <p className="mt-0.5 text-xs text-[#787269]">
                Arrivals, events &amp; invoice reminders
              </p>
            </div>
            <Link
              href="/dashboard/calendar"
              className="rounded-full border border-[#dcd6cc] bg-[#faf9f6] px-3 py-1.5 text-xs font-semibold text-[#1b4332] shadow-xs transition-all hover:border-[#c8dbd0] hover:bg-[#edf3ef]"
            >
              Calendar
            </Link>
          </div>

          <div className="space-y-2.5">
            {upcomingEvents.slice(0, 5).map((ev) => (
              <div
                key={ev.id}
                className="flex items-start gap-3 rounded-xl border border-[#e6e1d8] bg-[#faf9f6] p-3 shadow-xs transition-all hover:border-[#c8dbd0] hover:bg-white hover:shadow-sm"
              >
                <div
                  className={`flex min-w-[58px] flex-col items-center justify-center rounded-lg border px-2 py-2 text-center ${
                    ev.type === "VIP Arrival"
                      ? "border-[#c8dbd0] bg-[#edf3ef] text-[#1b4332]"
                      : ev.type === "Invoice Due"
                        ? "border-[#e6d1b3] bg-[#fbf3ea] text-[#9a5b25]"
                        : "border-[#dcd6cc] bg-white text-[#3b3833]"
                  }`}
                >
                  <span className="text-[10px] leading-none font-bold uppercase">
                    {ev.dayLabel}
                  </span>
                  <span className="mt-1 text-[9px] opacity-80">{ev.time}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-[#171614]">
                    {ev.title}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-[#787269]">
                    {ev.hotelName}
                  </p>
                  {ev.guests && (
                    <span className="mt-1.5 inline-block rounded-full border border-[#dcd6cc] bg-white px-2 py-0.5 text-[10px] font-medium text-[#5e5a54]">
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
