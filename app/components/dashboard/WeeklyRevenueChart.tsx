"use client";

import { useState } from "react";
import { RevenuePoint } from "@/redux/features/dashboardSlice";

interface WeeklyRevenueChartProps {
  data: RevenuePoint[];
  range: "7d" | "30d";
  darkMode: boolean;
  onRangeChange: (range: "7d" | "30d") => void;
}

export default function WeeklyRevenueChart({
  data,
  range,
  darkMode,
  onRangeChange,
}: WeeklyRevenueChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const maxRevenue = Math.max(...data.map((d) => d.revenue), 1);

  return (
    <div
      className={`animate-fade-up flex h-full flex-col justify-between rounded-[26px] p-6 transition-colors sm:p-7 ${
        darkMode
          ? "border border-white/8 bg-[#1b1b29]"
          : "bg-[#f4f5f7]"
      }`}
      style={{ animationDelay: "180ms" }}
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
            {range === "7d" ? "Weekly revenue" : "Monthly revenue"}
          </h2>
          <p
            className={`mt-0.5 text-xs ${
              darkMode ? "text-zinc-400" : "text-[#747888]"
            }`}
          >
            {range === "7d"
              ? "Last 7 days · Hover bars for bookings & inquiries"
              : "Last 4 weeks · Cumulative partner performance"}
          </p>
        </div>

        <div
          className={`inline-flex rounded-full p-1 text-xs font-medium ${
            darkMode ? "bg-white/8" : "bg-white shadow-xs"
          }`}
        >
          <button
            type="button"
            onClick={() => onRangeChange("7d")}
            className={`cursor-pointer rounded-full px-3 py-1 transition-all ${
              range === "7d"
                ? "bg-[#181726] text-[#dcf763]"
                : darkMode
                  ? "text-zinc-400 hover:text-white"
                  : "text-[#6b6f7e] hover:text-[#181726]"
            }`}
          >
            7 Days
          </button>
          <button
            type="button"
            onClick={() => onRangeChange("30d")}
            className={`cursor-pointer rounded-full px-3 py-1 transition-all ${
              range === "30d"
                ? "bg-[#181726] text-[#dcf763]"
                : darkMode
                  ? "text-zinc-400 hover:text-white"
                  : "text-[#6b6f7e] hover:text-[#181726]"
            }`}
          >
            30 Days
          </button>
        </div>
      </div>

      {/* Animated Bar Chart */}
      <div className="relative mt-8 flex h-[220px] items-end justify-between gap-2.5 sm:gap-4">
        {data.map((point, index) => {
          const heightPct = Math.max(
            Math.round((point.revenue / maxRevenue) * 100),
            24
          );
          const isHovered = hoveredIndex === index;

          let barColor = darkMode
            ? "bg-white/12 hover:bg-white/20"
            : "bg-[#e3e5ea] hover:bg-[#d5d8e0]";
          if (point.highlight === "obsidian") {
            barColor = darkMode ? "bg-white text-[#181726]" : "bg-[#181726]";
          } else if (point.highlight === "lime") {
            barColor = "bg-[#dcf763]";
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
                <div
                  className={`animate-modal-in pointer-events-none absolute -top-3 z-20 w-36 -translate-y-full rounded-xl px-3 py-2 text-center shadow-lg ${
                    darkMode
                      ? "border border-white/15 bg-[#0f0f17] text-white"
                      : "bg-[#181726] text-white"
                  }`}
                >
                  <p className="text-xs font-bold text-[#dcf763]">
                    ${point.revenue.toLocaleString()}
                  </p>
                  <p className="mt-0.5 text-[10px] text-zinc-300">
                    {point.bookings} bookings · {point.inquiries} inquiries
                  </p>
                </div>
              )}

              <div className="flex w-full flex-1 items-end">
                <div
                  className={`animate-grow-bar w-full cursor-pointer rounded-t-2xl rounded-b-lg transition-all duration-300 ${barColor} ${
                    isHovered ? "brightness-95 -translate-y-1 shadow-md" : ""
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
                    ? darkMode
                      ? "text-white"
                      : "text-[#181726]"
                    : darkMode
                      ? "text-zinc-400"
                      : "text-[#747888]"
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
