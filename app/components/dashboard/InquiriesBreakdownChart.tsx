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
  darkMode?: boolean;
}

export default function InquiriesBreakdownChart({
  confirmedCount,
  inquiriesCount,
  upcomingCount,
  checkedInCount,
}: InquiriesBreakdownChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const segments: Segment[] = [
    { label: "Confirmed / Paid", count: confirmedCount, color: "#1b4332" },
    { label: "Open Inquiries", count: inquiriesCount, color: "#c2864b" },
    { label: "Upcoming Items", count: upcomingCount, color: "#7fa891" },
    { label: "Checked In", count: checkedInCount, color: "#c9c1b4" },
  ];

  const total = segments.reduce((sum, s) => sum + s.count, 0) || 1;
  const radius = 50;
  const circumference = 2 * Math.PI * radius;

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
      className="animate-fade-up flex h-full flex-col justify-between rounded-[20px] border border-[#dcd6cc] bg-white p-6 shadow-[0_6px_24px_-12px_rgba(23,22,20,0.12)] transition-shadow duration-300 hover:shadow-[0_12px_30px_-14px_rgba(23,22,20,0.16)] sm:p-7"
      style={{ animationDelay: "280ms" }}
    >
      <div className="border-b border-[#ebe6dd] pb-4">
        <h2 className="text-lg font-semibold tracking-tight text-[#171614] sm:text-xl">
          Pipeline breakdown
        </h2>
        <p className="mt-0.5 text-xs text-[#787269]">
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
              stroke="#ede9e0"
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
            <span className="text-2xl font-bold text-[#171614] tabular-nums">
              {activeSegment ? activeSegment.count : total}
            </span>
            <span className="max-w-[82px] text-[10px] leading-tight font-medium text-[#787269]">
              {activeSegment ? `${activeSegment.pct}% share` : "Total active"}
            </span>
          </div>
        </div>

        {/* Interactive Legend */}
        <div className="w-full space-y-2">
          {slices.map((slice, idx) => (
            <button
              key={slice.label}
              type="button"
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
              onClick={() =>
                setActiveIndex((prev) => (prev === idx ? null : idx))
              }
              className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-all ${
                activeIndex === idx
                  ? "border-[#dcd6cc] bg-[#faf9f6] shadow-xs"
                  : "border-transparent hover:border-[#e6e1d8] hover:bg-[#faf9f6]"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span
                  className="h-3 w-3 shrink-0 rounded-full ring-2 ring-black/5"
                  style={{ backgroundColor: slice.color }}
                />
                <span className="font-medium text-[#3b3833]">{slice.label}</span>
              </span>
              <span className="font-bold text-[#171614] tabular-nums">
                {slice.count}{" "}
                <span className="font-normal text-[#787269]">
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
