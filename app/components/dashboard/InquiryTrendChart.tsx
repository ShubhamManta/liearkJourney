"use client";

import { useState } from "react";
import { RevenuePoint } from "@/redux/features/dashboardSlice";

interface InquiryTrendChartProps {
  data: RevenuePoint[];
  darkMode: boolean;
}

export default function InquiryTrendChart({
  data,
  darkMode,
}: InquiryTrendChartProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const width = 560;
  const height = 190;
  const padX = 28;
  const padY = 20;

  const maxVal = Math.max(
    ...data.flatMap((d) => [d.inquiries, d.bookings]),
    10
  );

  const xAt = (i: number) =>
    data.length <= 1
      ? width / 2
      : padX + (i / (data.length - 1)) * (width - padX * 2);
  const yAt = (v: number) =>
    height - padY - (v / maxVal) * (height - padY * 2);

  const buildSmoothPath = (values: number[]) => {
    if (values.length === 0) return "";
    return values.reduce((acc, v, i) => {
      const x = xAt(i);
      const y = yAt(v);
      if (i === 0) return `M ${x} ${y}`;
      const px = xAt(i - 1);
      const py = yAt(values[i - 1]);
      const cx = (px + x) / 2;
      return `${acc} C ${cx} ${py}, ${cx} ${y}, ${x} ${y}`;
    }, "");
  };

  const inquiryPath = buildSmoothPath(data.map((d) => d.inquiries));
  const bookingPath = buildSmoothPath(data.map((d) => d.bookings));
  const inquiryArea = `${inquiryPath} L ${xAt(data.length - 1)} ${
    height - padY
  } L ${xAt(0)} ${height - padY} Z`;

  const totalInquiries = data.reduce((sum, d) => sum + d.inquiries, 0);
  const totalBookings = data.reduce((sum, d) => sum + d.bookings, 0);
  const conversionRate = Math.round((totalBookings / (totalInquiries || 1)) * 100);

  return (
    <div
      className={`animate-fade-up flex h-full flex-col justify-between rounded-[26px] p-6 sm:p-7 ${
        darkMode ? "border border-white/8 bg-[#1b1b29]" : "bg-[#f4f5f7]"
      }`}
      style={{ animationDelay: "320ms" }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
            Inquiries vs bookings
          </h2>
          <p
            className={`mt-0.5 text-xs ${
              darkMode ? "text-zinc-400" : "text-[#747888]"
            }`}
          >
            {conversionRate}% lead-to-booking conversion rate
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium">
          <span className="flex items-center gap-1.5">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                darkMode ? "bg-white" : "bg-[#181726]"
              }`}
            />
            Inquiries ({totalInquiries})
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#b8db2f]" />
            Bookings ({totalBookings})
          </span>
        </div>
      </div>

      <div className="relative mt-5">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-[185px] w-full overflow-visible"
          aria-label="Inquiries vs bookings trend chart"
        >
          <defs>
            <linearGradient id="inquiryFill" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={darkMode ? "#dcf763" : "#181726"}
                stopOpacity={darkMode ? "0.22" : "0.14"}
              />
              <stop
                offset="100%"
                stopColor={darkMode ? "#dcf763" : "#181726"}
                stopOpacity="0"
              />
            </linearGradient>
          </defs>

          {/* Subtle Horizontal Grid Lines */}
          {[0.25, 0.5, 0.75, 1].map((t) => {
            const y = padY + t * (height - padY * 2);
            return (
              <line
                key={t}
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke={darkMode ? "rgba(255,255,255,0.06)" : "#e3e5ea"}
                strokeDasharray="4 4"
              />
            );
          })}

          <path d={inquiryArea} fill="url(#inquiryFill)" />

          <path
            d={inquiryPath}
            fill="none"
            stroke={darkMode ? "#ffffff" : "#181726"}
            strokeWidth="2.8"
            strokeLinecap="round"
            className="animate-draw-path"
          />

          <path
            d={bookingPath}
            fill="none"
            stroke="#c1e63b"
            strokeWidth="3"
            strokeLinecap="round"
            className="animate-draw-path"
            style={{ animationDelay: "120ms" }}
          />

          {/* Interactive Hover Points */}
          {data.map((d, idx) => {
            const cx = xAt(idx);
            const active = hoverIdx === idx;
            return (
              <g
                key={d.label}
                onMouseEnter={() => setHoverIdx(idx)}
                onMouseLeave={() => setHoverIdx(null)}
                className="cursor-pointer"
              >
                {active && (
                  <line
                    x1={cx}
                    y1={padY}
                    x2={cx}
                    y2={height - padY}
                    stroke={darkMode ? "rgba(220,247,99,0.4)" : "#181726"}
                    strokeOpacity="0.25"
                    strokeWidth="1.5"
                  />
                )}
                <circle
                  cx={cx}
                  cy={yAt(d.inquiries)}
                  r={active ? 5.5 : 3.5}
                  fill={darkMode ? "#ffffff" : "#181726"}
                  className="transition-all"
                />
                <circle
                  cx={cx}
                  cy={yAt(d.bookings)}
                  r={active ? 5.5 : 3.5}
                  fill="#dcf763"
                  stroke="#181726"
                  strokeWidth="1.5"
                  className="transition-all"
                />
                {/* Invisible wider hit zone */}
                <rect
                  x={cx - 24}
                  y={0}
                  width={48}
                  height={height}
                  fill="transparent"
                />
                <text
                  x={cx}
                  y={height - 2}
                  textAnchor="middle"
                  className={`text-[11px] font-medium ${
                    darkMode ? "fill-zinc-400" : "fill-[#747888]"
                  }`}
                >
                  {d.label}
                </text>
              </g>
            );
          })}
        </svg>

        {hoverIdx !== null && data[hoverIdx] && (
          <div className="animate-modal-in absolute top-0 right-2 rounded-xl bg-[#181726] px-3 py-2 text-[11px] text-white shadow-lg">
            <p className="font-semibold text-[#dcf763]">
              {data[hoverIdx].label}
            </p>
            <p className="mt-0.5 text-zinc-200">
              {data[hoverIdx].inquiries} inquiries · {data[hoverIdx].bookings}{" "}
              bookings
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
