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
  const { bookings, darkMode, searchQuery } = useAppSelector(selectDashboard);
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
      {/* Summary Strip */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-[#dcf763] p-5 text-[#181726]">
          <p className="text-xs font-semibold opacity-75">Total Bookings</p>
          <p className="mt-1 text-3xl font-bold">{bookings.length}</p>
        </div>
        <div
          className={`rounded-2xl p-5 ${
            darkMode ? "border border-white/8 bg-[#1b1b29]" : "bg-[#f4f5f7]"
          }`}
        >
          <p className="text-xs font-semibold opacity-65">Confirmed Revenue</p>
          <p className="mt-1 text-3xl font-bold">
            ${paidRevenue.toLocaleString()}
          </p>
        </div>
        <div className="rounded-2xl bg-[#181726] p-5 text-white">
          <p className="text-xs font-semibold text-zinc-400">
            Awaiting Settlement
          </p>
          <p className="mt-1 text-3xl font-bold text-[#dcf763]">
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
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                statusFilter === tab
                  ? "bg-[#181726] text-[#dcf763]"
                  : darkMode
                    ? "bg-white/8 text-zinc-300 hover:bg-white/14"
                    : "bg-[#f4f5f7] text-[#555966] hover:bg-[#e8eaef]"
              }`}
            >
              {tab}
            </button>
          )
        )}
      </div>

      {/* Full Table */}
      <div
        className={`overflow-hidden rounded-[26px] p-6 ${
          darkMode ? "border border-white/8 bg-[#1b1b29]" : "bg-[#f4f5f7]"
        }`}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead>
              <tr
                className={`border-b text-[11px] font-semibold tracking-wider uppercase ${
                  darkMode
                    ? "border-white/8 text-zinc-400"
                    : "border-[#e3e5ea] text-[#7c8090]"
                }`}
              >
                <th className="pb-3 pr-4">Guest &amp; Source</th>
                <th className="pb-3 pr-4">Invoice</th>
                <th className="pb-3 pr-4">Property &amp; Room</th>
                <th className="pb-3 pr-4">Stay Window</th>
                <th className="pb-3 pr-4">Amount</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 text-right">Update</th>
              </tr>
            </thead>
            <tbody
              className={`divide-y ${
                darkMode ? "divide-white/6" : "divide-[#e8eaef]"
              }`}
            >
              {filtered.map((b) => (
                <tr
                  key={b.id}
                  className={`transition-colors ${
                    darkMode ? "hover:bg-white/4" : "hover:bg-white/75"
                  }`}
                >
                  <td className="py-4 pr-4">
                    <p className="font-semibold">{b.guestName}</p>
                    <p className="text-[11px] opacity-60">{b.source}</p>
                  </td>
                  <td className="py-4 pr-4 font-mono text-xs opacity-75">
                    {b.invoice}
                  </td>
                  <td className="py-4 pr-4">
                    <p className="text-xs font-semibold">{b.hotelName}</p>
                    <p className="text-[11px] opacity-65">{b.roomType}</p>
                  </td>
                  <td className="py-4 pr-4 text-xs opacity-75">
                    {b.checkIn} ({b.nights}n · {b.guestsCount}g)
                  </td>
                  <td className="py-4 pr-4 font-bold tabular-nums">
                    ${b.amount.toLocaleString()}
                  </td>
                  <td className="py-4 pr-4">
                    <StatusPill status={b.status} darkMode={darkMode} />
                  </td>
                  <td className="py-4 text-right">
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
                      className={`h-8 cursor-pointer rounded-full border px-3 text-[11px] font-semibold focus:outline-none ${
                        darkMode
                          ? "border-white/15 bg-[#14141f] text-white"
                          : "border-[#d8dce4] bg-white text-[#181726]"
                      }`}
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
