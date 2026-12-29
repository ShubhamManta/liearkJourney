"use client";

import { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  CrmBookingStatus,
  deleteCrmBooking,
  fetchCrmBookings,
  formatInr,
  selectCrmBookings,
  updateCrmBookingStatus,
} from "@/redux/features/myFunction";
import { useToast } from "@/components/ToastProvider";
import BookingModal from "@/components/dashboard/crm/BookingModal";

const BOOKING_TABS: CrmBookingStatus[] = [
  "Upcoming",
  "On tour now",
  "Completed",
  "Cancelled",
];

export default function BookingsPage() {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const bookings = useAppSelector(selectCrmBookings);

  const [activeTab, setActiveTab] = useState<CrmBookingStatus>("Upcoming");
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchCrmBookings());
  }, [dispatch]);

  const confirmedBookings = useMemo(
    () => bookings.filter((b) => b.status !== "Cancelled"),
    [bookings]
  );

  const bookedValue = confirmedBookings.reduce((s, b) => s + b.total, 0);
  const receivedValue = confirmedBookings.reduce((s, b) => s + b.received, 0);
  const pendingValue = Math.max(0, bookedValue - receivedValue);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter((b) => {
      if (b.status !== activeTab) return false;
      if (
        q &&
        !`${b.reference} ${b.guestName} ${b.packageName}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [bookings, activeTab, search]);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#0f172a]">
            Bookings
          </h1>
          <p className="text-xs font-medium text-[#64748b]">
            {confirmedBookings.length} confirmed trips
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563eb] via-[#3b82f6] to-[#4f46e5] px-5 text-xs font-bold text-white shadow-[0_8px_18px_-8px_rgba(37,99,235,0.65)] transition-all hover:brightness-105"
        >
          + New booking
        </button>
      </div>

      {/* 3 Revenue Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-[#bfdbfe] bg-gradient-to-br from-white via-[#f8fbff] to-[#eff6ff] p-5 shadow-xs">
          <p className="text-xs font-bold text-[#2563eb]">Booked value</p>
          <p className="mt-2 text-2xl font-extrabold text-[#0f172a]">
            {formatInr(bookedValue)}
          </p>
          <p className="mt-0.5 text-[11px] text-[#64748b]">
            Confirmed bookings
          </p>
        </div>
        <div className="rounded-2xl border border-[#a7f3d0] bg-gradient-to-br from-white via-[#f3fdf8] to-[#ecfdf5] p-5 shadow-xs">
          <p className="text-xs font-bold text-[#059669]">Received</p>
          <p className="mt-2 text-2xl font-extrabold text-[#0f172a]">
            {formatInr(receivedValue)}
          </p>
          <p className="mt-0.5 text-[11px] text-[#64748b]">
            Payments collected
          </p>
        </div>
        <div className="rounded-2xl border border-[#fed7aa] bg-gradient-to-br from-white via-[#fffaf5] to-[#fff7ed] p-5 shadow-xs">
          <p className="text-xs font-bold text-[#ea580c]">Pending</p>
          <p className="mt-2 text-2xl font-extrabold text-[#0f172a]">
            {formatInr(pendingValue)}
          </p>
          <p className="mt-0.5 text-[11px] text-[#64748b]">
            Balance receivable
          </p>
        </div>
      </div>

      {/* Status Filter Tabs + Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {BOOKING_TABS.map((tab) => {
            const count = bookings.filter((b) => b.status === tab).length;
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold shadow-xs transition-all ${
                  active
                    ? "border-transparent bg-gradient-to-r from-[#2563eb] to-[#4f46e5] text-white shadow-[0_6px_14px_-6px_rgba(37,99,235,0.65)]"
                    : "border-[#cbd5e1] bg-white text-[#334155] hover:border-[#93c5fd]"
                }`}
              >
                {tab} {count}
              </button>
            );
          })}
        </div>

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Booking no. or guest name"
          className="h-10 w-full rounded-full border border-[#cbd5e1] bg-white px-4 text-xs text-[#0f172a] placeholder:text-[#94a3b8] shadow-xs focus:border-[#2563eb] focus:outline-none sm:w-64"
        />
      </div>

      {/* Booking Cards */}
      {visible.length === 0 ? (
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-12 text-center shadow-xs">
          <p className="text-sm font-bold text-[#0f172a]">
            No {activeTab.toLowerCase()} bookings
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((booking) => {
            const pending = Math.max(0, booking.total - booking.received);
            const paidPct = booking.total
              ? Math.round((booking.received / booking.total) * 100)
              : 0;
            return (
              <article
                key={booking.id}
                className="rounded-2xl border border-[#bfdbfe] bg-white p-5 shadow-[0_6px_20px_-14px_rgba(15,23,42,0.16)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-[#2563eb]">
                      {booking.reference}
                    </p>
                    <p className="truncate text-sm font-extrabold text-[#0f172a]">
                      {booking.guestName}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <select
                      aria-label={`Status for ${booking.reference}`}
                      value={booking.status}
                      onChange={(e) => {
                        const next = e.target.value as CrmBookingStatus;
                        dispatch(
                          updateCrmBookingStatus({
                            id: booking.id,
                            status: next,
                          })
                        );
                        showToast(`${booking.reference} → ${next}`, "success");
                      }}
                      className="cursor-pointer rounded-full bg-[#dbeafe] px-2.5 py-1 text-[11px] font-bold text-[#1d4ed8] focus:outline-none"
                    >
                      {BOOKING_TABS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      aria-label={`Delete ${booking.reference}`}
                      onClick={() => {
                        dispatch(deleteCrmBooking(booking.id));
                        showToast(`Removed ${booking.reference}`, "info");
                      }}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#94a3b8] hover:bg-rose-50 hover:text-rose-600"
                    >
                      ×
                    </button>
                  </div>
                </div>

                <div className="mt-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3">
                  <p className="truncate text-xs font-bold text-[#0f172a]">
                    {booking.packageName}
                  </p>
                  <p className="mt-1 text-[11px] text-[#64748b]">
                    {booking.travelDates} · {booking.guests}
                  </p>
                </div>

                <div className="mt-3 rounded-xl border border-[#e2e8f0] p-3">
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <p className="text-[10px] text-[#64748b]">Total</p>
                      <p className="font-extrabold text-[#0f172a]">
                        {formatInr(booking.total)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#64748b]">Received</p>
                      <p className="font-extrabold text-[#059669]">
                        {formatInr(booking.received)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#64748b]">Pending</p>
                      <p className="font-extrabold text-[#ea580c]">
                        {formatInr(pending)}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#e2e8f0]">
                    <div
                      className="h-full rounded-full bg-[#10b981] transition-all"
                      style={{ width: `${paidPct}%` }}
                    />
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 text-[11px]">
                  <span className="rounded-full bg-[#eef2f7] px-2.5 py-1 font-semibold text-[#334155]">
                    Handled by {booking.handledBy}
                  </span>
                  <span className="font-semibold text-[#64748b]">
                    {booking.phone}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
