"use client";

import { useState } from "react";
import { useAppSelector } from "@/redux/hooks";
import { GuestUser, selectDashboard } from "@/redux/features/dashboardSlice";
import StatusPill from "@/components/dashboard/StatusPill";

export default function UsersPage() {
  const { users, searchQuery } = useAppSelector(selectDashboard);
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
            className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold shadow-xs transition-all ${
              roleFilter === role
                ? "border-[#1b4332] bg-[#1b4332] text-white"
                : "border-[#dcd6cc] bg-white text-[#5e5a54] hover:border-[#1b4332]/40 hover:text-[#171614]"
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
            className="flex flex-col justify-between rounded-[20px] border border-[#dcd6cc] bg-white p-5 shadow-[0_6px_24px_-12px_rgba(23,22,20,0.12)] transition-all hover:-translate-y-0.5 hover:border-[#c8dbd0] hover:shadow-[0_14px_30px_-14px_rgba(23,22,20,0.18)]"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-black/5 text-sm font-bold shadow-xs ${user.avatarColor}`}
                  >
                    {user.initials}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#171614]">
                      {user.name}
                    </h3>
                    <p className="text-xs text-[#787269]">{user.city}</p>
                  </div>
                </div>
                <StatusPill status={user.role} />
              </div>

              <div className="mt-4 space-y-1.5 border-t border-[#ebe6dd] pt-4 text-xs text-[#5e5a54]">
                <p className="truncate font-medium text-[#3b3833]">
                  {user.email}
                </p>
                <p>{user.phone}</p>
                <p>Property: {user.lastStay}</p>
              </div>
            </div>

            {user.stays > 0 && (
              <div className="mt-4 flex items-center justify-between rounded-xl border border-[#e6e1d8] bg-[#faf9f6] px-3.5 py-2.5 text-xs text-[#3b3833] shadow-xs">
                <span>
                  <strong className="font-bold text-[#171614]">
                    {user.stays}
                  </strong>{" "}
                  stays
                </span>
                <span className="font-bold text-[#1b4332] tabular-nums">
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
