"use client";

import { useState } from "react";
import { useAppSelector } from "@/redux/hooks";
import { GuestUser, selectDashboard } from "@/redux/features/dashboardSlice";
import StatusPill from "@/components/dashboard/StatusPill";

export default function UsersPage() {
  const { users, darkMode, searchQuery } = useAppSelector(selectDashboard);
  const [roleFilter, setRoleFilter] = useState<"All" | GuestUser["role"]>(
    "All"
  );

  const q = searchQuery.trim().toLowerCase();
  const filtered = users.filter((u) => {
    const matchesRole = roleFilter === "All" || u.role === roleFilter;
    const matchesQuery =
      !q ||
      `${u.name} ${u.email} ${u.city} ${u.lastStay}`.toLowerCase().includes(q);
    return matchesRole && matchesQuery;
  });

  return (
    <div className="animate-fade-up space-y-5">
      {/* Role Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {(
          ["All", "VIP Guest", "Guest", "Hotel Manager", "Concierge"] as const
        ).map((role) => (
          <button
            key={role}
            type="button"
            onClick={() => setRoleFilter(role)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
              roleFilter === role
                ? "bg-[#dcf763] text-[#181726]"
                : darkMode
                  ? "bg-white/8 text-zinc-300 hover:bg-white/14"
                  : "bg-[#f4f5f7] text-[#555966] hover:bg-[#e8eaef]"
            }`}
          >
            {role}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((user) => (
          <div
            key={user.id}
            className={`flex flex-col justify-between rounded-[24px] p-5 transition-all hover:-translate-y-0.5 hover:shadow-md ${
              darkMode ? "border border-white/8 bg-[#1b1b29]" : "bg-[#f4f5f7]"
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold ${user.avatarColor}`}
                  >
                    {user.initials}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold">{user.name}</h3>
                    <p className="text-xs opacity-65">{user.city}</p>
                  </div>
                </div>
                <StatusPill status={user.role} darkMode={darkMode} />
              </div>

              <div
                className={`mt-4 space-y-1.5 border-t pt-4 text-xs ${
                  darkMode ? "border-white/8" : "border-[#e3e5ea]"
                }`}
              >
                <p className="truncate opacity-80">{user.email}</p>
                <p className="opacity-70">{user.phone}</p>
                <p className="opacity-70">Property: {user.lastStay}</p>
              </div>
            </div>

            {user.stays > 0 && (
              <div
                className={`mt-4 flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs ${
                  darkMode ? "bg-white/6" : "bg-white"
                }`}
              >
                <span>
                  <strong className="font-bold">{user.stays}</strong> stays
                </span>
                <span className="font-bold tabular-nums">
                  ${user.totalSpent.toLocaleString()}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
