"use client";

interface StatusPillProps {
  status: string;
  darkMode?: boolean;
}

export default function StatusPill({ status, darkMode }: StatusPillProps) {
  const normalized = status.toLowerCase();

  if (
    normalized === "paid" ||
    normalized === "verified" ||
    normalized === "resolved" ||
    normalized === "confirmed" ||
    normalized === "vip guest"
  ) {
    return (
      <span className="inline-flex items-center rounded-full bg-[#dcf763] px-3 py-1 text-[11px] font-semibold text-[#181726]">
        {status}
      </span>
    );
  }

  if (normalized === "checked in" || normalized === "hotel manager") {
    return (
      <span
        className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold ${
          darkMode
            ? "bg-white/15 text-white"
            : "bg-[#181726] text-[#faf9f6]"
        }`}
      >
        {status}
      </span>
    );
  }

  if (normalized === "unread" || normalized === "high") {
    return (
      <span className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-[11px] font-semibold text-amber-900">
        {status}
      </span>
    );
  }

  if (normalized === "cancelled") {
    return (
      <span className="inline-flex items-center rounded-full bg-rose-100 px-3 py-1 text-[11px] font-semibold text-rose-700">
        {status}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold ${
        darkMode
          ? "bg-white/10 text-zinc-200"
          : "bg-[#eceef2] text-[#3f414d]"
      }`}
    >
      {status}
    </span>
  );
}
