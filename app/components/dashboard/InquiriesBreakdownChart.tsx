"use client";

import { useState } from "react";

interface Segment {
  label: string;
  count: number;
  color: string;
}

interface InquiriesBreakdownChartProps {
  confirmedCount: number;
  inquiriesCount: number;
  upcomingCount: number;
  checkedInCount: number;
  darkMode: boolean;
}

export default function InquiriesBreakdownChart({
  confirmedCount,
  inquiriesCount,
  upcomingCount,
  checkedInCount,
  darkMode,
}: InquiriesBreakdownChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const segments: Segment[] = [
    { label: "Confirmed / Paid", count: confirmedCount, color: "#dcf763" },
    {
      label: "Open Inquiries",
      count: inquiriesCount,
      color: darkMode ? "#ffffff" : "#181726",
    },
    { label: "Upcoming Items", count: upcomingCount, color: "#9aa3b2" },
    { label: "Checked In", count: checkedInCount, color: "#64748b" },
  ];

  const total = segments.reduce((sum, s) => sum + s.count, 0) || 1;
  const radius = 50;
  const circumference = 2 * Math.PI * radius;

  // Precompute cumulative offsets cleanly outside render side effects
  const slices = segments.reduce<
    Array<Segment & { dash: number; offset: number; pct: number }>
  >((acc, seg) => {
    const prevSum = acc.reduce((sum, s) => sum + s.dash, 0);
    const dash = (seg.count / total) * circumference;
    acc.push({
      ...seg,
      dash,
      offset: -prevSum,
      pct: Math.round((seg.count / total) * 100),
    });
    return acc;
  }, []);

  const activeSegment = activeIndex !== null ? slices[activeIndex] : null;

  return (
    <div
      className={`animate-fade-up flex h-full flex-col justify-between rounded-[26px] p-6 sm:p-7 ${
        darkMode ? "border border-white/8 bg-[#1b1b29]" : "bg-[#f4f5f7]"
      }`}
      style={{ animationDelay: "280ms" }}
    >
      <div>
        <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
          Pipeline breakdown
        </h2>
        <p
          className={`mt-0.5 text-xs ${
            darkMode ? "text-zinc-400" : "text-[#747888]"
          }`}
        >
          Bookings, inquiries &amp; upcoming actions
        </p>
      </div>

      <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row">
        {/* Donut SVG */}
        <div className="relative h-40 w-40 shrink-0">
          <svg
            viewBox="0 0 130 130"
            className="h-full w-full -rotate-90"
            aria-label="Pipeline breakdown donut chart"
          >
            <circle
              cx="65"
              cy="65"
              r={radius}
              fill="none"
              stroke={darkMode ? "rgba(255,255,255,0.08)" : "#e3e5ea"}
              strokeWidth="18"
            />
            {slices.map((slice, idx) => (
              <circle
                key={slice.label}
                cx="65"
                cy="65"
                r={radius}
                fill="none"
                stroke={slice.color}
                strokeWidth={activeIndex === idx ? "22" : "18"}
                strokeDasharray={`${Math.max(slice.dash - 3, 2)} ${circumference}`}
                strokeDashoffset={slice.offset}
                strokeLinecap="round"
                className="animate-draw-donut cursor-pointer transition-all duration-300"
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseLeave={() => setActiveIndex(null)}
              />
            ))}
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-bold tabular-nums">
              {activeSegment ? activeSegment.count : total}
            </span>
            <span
              className={`max-w-[82px] text-[10px] font-medium leading-tight ${
                darkMode ? "text-zinc-400" : "text-[#747888]"
              }`}
            >
              {activeSegment ? `${activeSegment.pct}% share` : "Total active"}
            </span>
          </div>
        </div>

        {/* Interactive Legend */}
        <div className="w-full space-y-2.5">
          {slices.map((slice, idx) => (
            <button
              key={slice.label}
              type="button"
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
              onClick={() =>
                setActiveIndex((prev) => (prev === idx ? null : idx))
              }
              className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-all ${
                activeIndex === idx
                  ? darkMode
                    ? "bg-white/10"
                    : "bg-white shadow-xs"
                  : darkMode
                    ? "hover:bg-white/5"
                    : "hover:bg-white/70"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{ backgroundColor: slice.color }}
                />
                <span className="font-medium">{slice.label}</span>
              </span>
              <span className="font-bold tabular-nums">
                {slice.count}{" "}
                <span
                  className={`font-normal ${
                    darkMode ? "text-zinc-400" : "text-[#808496]"
                  }`}
                >
                  ({slice.pct}%)
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
