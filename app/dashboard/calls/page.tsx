"use client";

import { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  CallBucket,
  deleteCall,
  fetchCrmCalls,
  selectCrmCalls,
  toggleCallDone,
} from "@/redux/features/myFunction";
import { useToast } from "@/components/ToastProvider";
import CallModal from "@/components/dashboard/crm/CallModal";

export default function CallsPage() {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const calls = useAppSelector(selectCrmCalls);

  const [scope, setScope] = useState<"Mine" | "Everyone">("Mine");
  const [activeBucket, setActiveBucket] = useState<CallBucket>("Today");
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchCrmCalls());
  }, [dispatch]);

  const scopedCalls = useMemo(() => {
    if (scope === "Everyone") return calls;
    return calls.filter((c) => c.assignedTo === "Shubham");
  }, [calls, scope]);

  const counts = {
    Overdue: calls.filter((c) => c.bucket === "Overdue" && !c.done).length,
    Today: calls.filter((c) => c.bucket === "Today" && !c.done).length,
    Upcoming: calls.filter((c) => c.bucket === "Upcoming").length,
  };

  const visibleCalls = scopedCalls.filter((c) => c.bucket === activeBucket);
  const pendingCount = calls.filter((c) => !c.done).length;

  return (
    <div className="space-y-5">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#0f172a]">
            My calls
          </h1>
          <p className="text-xs font-medium text-[#64748b]">
            {pendingCount} pending for you
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="inline-flex rounded-full border border-[#cbd5e1] bg-white p-0.5 shadow-xs">
            {(["Mine", "Everyone"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setScope(tab)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                  scope === tab
                    ? "bg-gradient-to-r from-[#2563eb] to-[#4f46e5] text-white shadow-xs"
                    : "text-[#475569] hover:text-[#0f172a]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563eb] via-[#3b82f6] to-[#4f46e5] px-5 text-xs font-bold text-white shadow-[0_8px_18px_-8px_rgba(37,99,235,0.65)] transition-all hover:brightness-105"
          >
            + Schedule
          </button>
        </div>
      </div>

      {/* 3 Bucket Tabs */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        {(
          [
            {
              bucket: "Overdue" as CallBucket,
              labelColor: "text-rose-600",
              border:
                activeBucket === "Overdue"
                  ? "border-rose-500 ring-2 ring-rose-500/15"
                  : "border-[#fecdd3]",
            },
            {
              bucket: "Today" as CallBucket,
              labelColor: "text-[#2563eb]",
              border:
                activeBucket === "Today"
                  ? "border-[#2563eb] ring-2 ring-[#2563eb]/15"
                  : "border-[#bfdbfe]",
            },
            {
              bucket: "Upcoming" as CallBucket,
              labelColor: "text-[#4f46e5]",
              border:
                activeBucket === "Upcoming"
                  ? "border-[#4f46e5] ring-2 ring-[#4f46e5]/15"
                  : "border-[#c7d2fe]",
            },
          ] as const
        ).map((item) => (
          <button
            key={item.bucket}
            type="button"
            onClick={() => setActiveBucket(item.bucket)}
            className={`cursor-pointer rounded-2xl border bg-white p-5 text-left shadow-xs transition-all hover:shadow-md ${item.border}`}
          >
            <p className={`text-xs font-bold ${item.labelColor}`}>
              {item.bucket}
            </p>
            <p className="mt-2 text-2xl font-extrabold text-[#0f172a]">
              {counts[item.bucket]}
            </p>
          </button>
        ))}
      </div>

      {/* Call Cards */}
      {visibleCalls.length === 0 ? (
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-12 text-center shadow-xs">
          <p className="text-sm font-bold text-[#0f172a]">
            No calls in {activeBucket}
          </p>
          <p className="mt-1 text-xs text-[#64748b]">
            Switch to &ldquo;Everyone&rdquo; or schedule a new follow-up call.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleCalls.map((call) => (
            <article
              key={call.id}
              className="flex flex-col rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_6px_20px_-14px_rgba(15,23,42,0.16)]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#2563eb]">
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
                      {call.packageName}
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                    call.done
                      ? "bg-[#d1fae5] text-[#047857]"
                      : call.bucket === "Overdue"
                        ? "bg-[#ffe4e6] text-[#be123c]"
                        : "bg-[#dbeafe] text-[#1d4ed8]"
                  }`}
                >
                  {call.status}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3">
                <div>
                  <p className="text-sm font-extrabold text-[#0f172a]">
                    {call.phone}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#64748b]">
                    {call.bucket} · {call.time} · {call.assignedTo}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <a
                    href={`tel:${call.phone.replace(/\s+/g, "")}`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#bfdbfe] bg-[#eff6ff] text-[#2563eb]"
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
                </div>
              </div>

              <p className="mt-3 flex-1 text-xs leading-relaxed text-[#475569]">
                {call.notes}
              </p>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    dispatch(toggleCallDone(call.id));
                    showToast(
                      call.done ? "Reopened call" : "Call marked done!",
                      "success"
                    );
                  }}
                  className={`flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border text-xs font-bold transition-colors ${
                    call.done
                      ? "border-[#cbd5e1] bg-[#f8fafc] text-[#475569]"
                      : "border-[#bbf7d0] bg-[#ecfdf5] text-[#047857] hover:bg-[#d1fae5]"
                  }`}
                >
                  {call.done ? "Reopen" : "✓ Mark done"}
                </button>
                <button
                  type="button"
                  aria-label={`Delete call for ${call.customerName}`}
                  onClick={() => {
                    dispatch(deleteCall(call.id));
                    showToast("Call deleted", "info");
                  }}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#fecdd3] bg-[#fff1f2] text-rose-600 hover:bg-rose-100"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M3 6h18" />
                    <path d="M8 6V4h8v2" />
                    <path d="M19 6l-1 14H6L5 6" />
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <CallModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
