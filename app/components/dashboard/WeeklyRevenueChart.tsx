"use client";

import { useState } from "react";
import { RevenuePoint } from "@/redux/features/dashboardSlice";

interface WeeklyRevenueChartProps {
  data: RevenuePoint[];
  range: "7d" | "30d";
  darkMode?: boolean;
  onRangeChange: (range: "7d" | "30d") => void;
}

export default function WeeklyRevenueChart({
  data,
  range,
  onRangeChange,
}: WeeklyRevenueChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const maxRevenue = Math.max(...data.map((d) => d.revenue), 1);

  return (
    <div
      className="animate-fade-up flex h-full flex-col justify-between rounded-[20px] border border-[#dcd6cc] bg-white p-6 shadow-[0_6px_24px_-12px_rgba(23,22,20,0.12)] transition-shadow duration-300 hover:shadow-[0_12px_30px_-14px_rgba(23,22,20,0.16)] sm:p-7"
      style={{ animationDelay: "180ms" }}
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#ebe6dd] pb-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-[#171614] sm:text-xl">
            {range === "7d" ? "Weekly revenue" : "Monthly revenue"}
          </h2>
          <p className="mt-0.5 text-xs text-[#787269]">
            {range === "7d"
              ? "Last 7 days · Hover bars for bookings & inquiries"
              : "Last 4 weeks · Cumulative partner performance"}
          </p>
        </div>

        <div className="inline-flex rounded-full border border-[#dcd6cc] bg-[#f7f5f0] p-1 text-xs font-medium shadow-xs">
          <button
            type="button"
            onClick={() => onRangeChange("7d")}
            className={`cursor-pointer rounded-full px-3 py-1 transition-all ${
              range === "7d"
                ? "bg-[#1b4332] text-white shadow-xs"
                : "text-[#5e5a54] hover:text-[#171614]"
            }`}
          >
            7 Days
          </button>
          <button
            type="button"
            onClick={() => onRangeChange("30d")}
            className={`cursor-pointer rounded-full px-3 py-1 transition-all ${
              range === "30d"
                ? "bg-[#1b4332] text-white shadow-xs"
                : "text-[#5e5a54] hover:text-[#171614]"
            }`}
          >
            30 Days
          </button>
        </div>
      </div>

      {/* Animated Bar Chart */}
      <div className="relative mt-7 flex h-[220px] items-end justify-between gap-2.5 sm:gap-4">
        {data.map((point, index) => {
          const heightPct = Math.max(
            Math.round((point.revenue / maxRevenue) * 100),
            24
          );
          const isHovered = hoveredIndex === index;

          let barColor = "border border-[#d8d1c4] bg-[#eae5dc] hover:bg-[#ddd6c8]";
          if (point.highlight === "obsidian") {
            barColor = "border border-[#143326] bg-[#1b4332]";
          } else if (point.highlight === "lime") {
            barColor = "border border-[#6a947c] bg-[#7fa891]";
          }

          return (
            <div
              key={`${range}-${point.label}`}
              className="relative flex h-full flex-1 flex-col items-center justify-end gap-2.5"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Floating Tooltip */}
              {isHovered && (
                <div className="animate-modal-in pointer-events-none absolute -top-3 z-20 w-36 -translate-y-full rounded-xl border border-[#dcd6cc] bg-white px-3 py-2 text-center shadow-lg">
                  <p className="text-xs font-bold text-[#1b4332]">
                    ${point.revenue.toLocaleString()}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#5e5a54]">
                    {point.bookings} bookings · {point.inquiries} inquiries
                  </p>
                </div>
              )}

              <div className="flex w-full flex-1 items-end">
                <div
                  className={`animate-grow-bar w-full cursor-pointer rounded-t-xl rounded-b-md shadow-xs transition-all duration-300 ${barColor} ${
                    isHovered ? "-translate-y-1 shadow-md brightness-95" : ""
                  }`}
                  style={{
                    height: `${heightPct}%`,
                    animationDelay: `${index * 60}ms`,
                  }}
                />
              </div>

              <span
                className={`text-xs font-medium ${
                  isHovered || point.highlight
                    ? "text-[#171614]"
                    : "text-[#787269]"
                }`}
              >
                {point.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
