"use client";

import { useState } from "react";
import { RevenuePoint } from "@/redux/features/dashboardSlice";

interface InquiryTrendChartProps {
  data: RevenuePoint[];
  darkMode?: boolean;
}

export default function InquiryTrendChart({ data }: InquiryTrendChartProps) {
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
  const conversionRate = Math.round(
    (totalBookings / (totalInquiries || 1)) * 100
  );

  return (
    <div
      className="animate-fade-up flex h-full flex-col justify-between rounded-[20px] border border-[#dcd6cc] bg-white p-6 shadow-[0_6px_24px_-12px_rgba(23,22,20,0.12)] transition-shadow duration-300 hover:shadow-[0_12px_30px_-14px_rgba(23,22,20,0.16)] sm:p-7"
      style={{ animationDelay: "320ms" }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#ebe6dd] pb-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-[#171614] sm:text-xl">
            Inquiries vs bookings
          </h2>
          <p className="mt-0.5 text-xs text-[#787269]">
            {conversionRate}% lead-to-booking conversion rate
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium text-[#4a4640]">
          <span className="flex items-center gap-1.5 rounded-full border border-[#e6e1d8] bg-[#faf9f6] px-2.5 py-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#1b4332]" />
            Inquiries ({totalInquiries})
          </span>
          <span className="flex items-center gap-1.5 rounded-full border border-[#e6e1d8] bg-[#faf9f6] px-2.5 py-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#c2864b]" />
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
              <stop offset="0%" stopColor="#1b4332" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#1b4332" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75, 1].map((t) => {
            const y = padY + t * (height - padY * 2);
            return (
              <line
                key={t}
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke="#e6e1d8"
                strokeDasharray="4 4"
              />
            );
          })}

          <path d={inquiryArea} fill="url(#inquiryFill)" />

          <path
            d={inquiryPath}
            fill="none"
            stroke="#1b4332"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="animate-draw-path"
          />

          <path
            d={bookingPath}
            fill="none"
            stroke="#c2864b"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="animate-draw-path"
            style={{ animationDelay: "120ms" }}
          />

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
                    stroke="#1b4332"
                    strokeOpacity="0.2"
                    strokeWidth="1.5"
                  />
                )}
                <circle
                  cx={cx}
                  cy={yAt(d.inquiries)}
                  r={active ? 5.5 : 3.5}
                  fill="#1b4332"
                  className="transition-all"
                />
                <circle
                  cx={cx}
                  cy={yAt(d.bookings)}
                  r={active ? 5.5 : 3.5}
                  fill="#ffffff"
                  stroke="#c2864b"
                  strokeWidth="2"
                  className="transition-all"
                />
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
                  className="fill-[#787269] text-[11px] font-medium"
                >
                  {d.label}
                </text>
              </g>
            );
          })}
        </svg>

        {hoverIdx !== null && data[hoverIdx] && (
          <div className="animate-modal-in absolute top-0 right-2 rounded-xl border border-[#dcd6cc] bg-white px-3 py-2 text-[11px] shadow-lg">
            <p className="font-semibold text-[#1b4332]">
              {data[hoverIdx].label}
            </p>
            <p className="mt-0.5 text-[#5e5a54]">
              {data[hoverIdx].inquiries} inquiries · {data[hoverIdx].bookings}{" "}
              bookings
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
