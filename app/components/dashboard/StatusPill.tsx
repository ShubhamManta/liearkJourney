"use client";

interface StatusPillProps {
  status: string;
  darkMode?: boolean;
}

export default function StatusPill({ status }: StatusPillProps) {
  const normalized = status.toLowerCase();

  if (
    normalized === "paid" ||
    normalized === "verified" ||
    normalized === "resolved" ||
    normalized === "confirmed" ||
    normalized === "vip guest"
  ) {
    return (
      <span className="inline-flex items-center rounded-full border border-[#c8dbd0] bg-[#edf3ef] px-3 py-1 text-[11px] font-semibold text-[#1b4332] shadow-[0_1px_2px_rgba(27,67,50,0.08)]">
        {status}
      </span>
    );
  }

  if (normalized === "checked in" || normalized === "hotel manager") {
    return (
      <span className="inline-flex items-center rounded-full border border-[#c8d8e6] bg-[#eff4f8] px-3 py-1 text-[11px] font-semibold text-[#2d4f6b] shadow-[0_1px_2px_rgba(45,79,107,0.08)]">
        {status}
      </span>
    );
  }

  if (
    normalized === "unread" ||
    normalized === "high" ||
    normalized === "pending"
  ) {
    return (
      <span className="inline-flex items-center rounded-full border border-[#e6d1b3] bg-[#fbf3ea] px-3 py-1 text-[11px] font-semibold text-[#9a5b25] shadow-[0_1px_2px_rgba(154,91,37,0.08)]">
        {status}
      </span>
    );
  }

  if (normalized === "cancelled") {
    return (
      <span className="inline-flex items-center rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-[11px] font-semibold text-rose-700 shadow-[0_1px_2px_rgba(190,18,60,0.08)]">
        {status}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center rounded-full border border-[#dcd6cc] bg-[#f7f5f0] px-3 py-1 text-[11px] font-semibold text-[#4a4640]">
      {status}
    </span>
  );
}
