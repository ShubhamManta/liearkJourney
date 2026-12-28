"use client";

import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  BookingStatus,
  selectDashboard,
  updateBookingStatus,
} from "@/redux/features/dashboardSlice";
import StatusPill from "@/components/dashboard/StatusPill";

export default function BookingsPage() {
  const dispatch = useAppDispatch();
  const { bookings, searchQuery } = useAppSelector(selectDashboard);
  const [statusFilter, setStatusFilter] = useState<"All" | BookingStatus>("All");

  const q = searchQuery.trim().toLowerCase();
  const filtered = bookings.filter((b) => {
    const matchesStatus = statusFilter === "All" || b.status === statusFilter;
    const matchesQuery =
      !q ||
      `${b.guestName} ${b.invoice} ${b.hotelName} ${b.roomType} ${b.city}`
        .toLowerCase()
        .includes(q);
    return matchesStatus && matchesQuery;
  });

  const paidRevenue = bookings
    .filter((b) => b.status === "Paid" || b.status === "Checked In")
    .reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="animate-fade-up space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#c8dbd0] bg-[#edf3ef] p-5 text-[#171614] shadow-[0_6px_20px_-10px_rgba(27,67,50,0.2)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-12px_rgba(27,67,50,0.28)]">
          <p className="text-xs font-semibold tracking-wide text-[#1b4332] uppercase">
            Total Bookings
          </p>
          <p className="mt-1.5 text-3xl font-bold">{bookings.length}</p>
        </div>
        <div className="rounded-2xl border border-[#dcd6cc] bg-white p-5 text-[#171614] shadow-[0_6px_20px_-10px_rgba(23,22,20,0.1)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-12px_rgba(23,22,20,0.16)]">
          <p className="text-xs font-semibold tracking-wide text-[#6e6961] uppercase">
            Confirmed Revenue
          </p>
          <p className="mt-1.5 text-3xl font-bold">
            ${paidRevenue.toLocaleString()}
          </p>
        </div>
        <div className="rounded-2xl border border-[#e6d1b3] bg-[#fbf3ea] p-5 text-[#171614] shadow-[0_6px_20px_-10px_rgba(154,91,37,0.2)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-12px_rgba(154,91,37,0.28)]">
          <p className="text-xs font-semibold tracking-wide text-[#9a5b25] uppercase">
            Awaiting Settlement
          </p>
          <p className="mt-1.5 text-3xl font-bold text-[#7a4b21]">
            {bookings.filter((b) => b.status === "Pending").length} invoices
          </p>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {(["All", "Paid", "Pending", "Checked In", "Cancelled"] as const).map(
          (tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold shadow-xs transition-all ${
                statusFilter === tab
                  ? "border-[#1b4332] bg-[#1b4332] text-white"
                  : "border-[#dcd6cc] bg-white text-[#5e5a54] hover:border-[#1b4332]/40 hover:text-[#171614]"
              }`}
            >
              {tab}
            </button>
          )
        )}
      </div>

      {/* Structured Data Table */}
      <div className="overflow-hidden rounded-[20px] border border-[#dcd6cc] bg-white shadow-[0_6px_24px_-12px_rgba(23,22,20,0.12)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b border-[#e6e1d8] bg-[#f7f5f0]">
              <tr className="text-[11px] font-semibold tracking-wider text-[#6e6961] uppercase">
                <th className="px-6 py-3.5">Guest &amp; Source</th>
                <th className="px-4 py-3.5">Invoice</th>
                <th className="px-4 py-3.5">Property &amp; Room</th>
                <th className="px-4 py-3.5">Stay Window</th>
                <th className="px-4 py-3.5">Amount</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-6 py-3.5 text-right">Update</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ebe6dd]">
              {filtered.map((b) => (
                <tr key={b.id} className="transition-colors hover:bg-[#f5f8f6]">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-[#171614]">
                      {b.guestName}
                    </p>
                    <p className="text-[11px] text-[#787269]">{b.source}</p>
                  </td>
                  <td className="px-4 py-4 font-mono text-xs text-[#5e5a54]">
                    {b.invoice}
                  </td>
                  <td className="px-4 py-4">
                    <p className="text-xs font-semibold text-[#171614]">
                      {b.hotelName}
                    </p>
                    <p className="text-[11px] text-[#787269]">{b.roomType}</p>
                  </td>
                  <td className="px-4 py-4 text-xs text-[#5e5a54]">
                    {b.checkIn} ({b.nights}n · {b.guestsCount}g)
                  </td>
                  <td className="px-4 py-4 font-bold text-[#171614] tabular-nums">
                    ${b.amount.toLocaleString()}
                  </td>
                  <td className="px-4 py-4">
                    <StatusPill status={b.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <select
                      aria-label={`Update status for ${b.invoice}`}
                      value={b.status}
                      onChange={(e) =>
                        dispatch(
                          updateBookingStatus({
                            id: b.id,
                            status: e.target.value as BookingStatus,
                          })
                        )
                      }
                      className="h-8 cursor-pointer rounded-full border border-[#dcd6cc] bg-[#faf9f6] px-3 text-[11px] font-semibold text-[#171614] shadow-xs focus:border-[#1b4332] focus:outline-none"
                    >
                      <option value="Paid">Paid</option>
                      <option value="Pending">Pending</option>
                      <option value="Checked In">Checked In</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
