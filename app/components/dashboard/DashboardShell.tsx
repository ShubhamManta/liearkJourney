"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  markAllNotificationsRead,
  selectDashboard,
  setDashboardSearch,
  toggleDarkMode,
} from "@/redux/features/dashboardSlice";
import { logoutUser, selectAuth } from "@/redux/features/myFunction";

const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: (
      <svg
        className="h-[18px] w-[18px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
      </svg>
    ),
  },
  {
    label: "Messages",
    href: "/dashboard/messages",
    icon: (
      <svg
        className="h-[18px] w-[18px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <path d="M8 10h.01" />
        <path d="M12 10h.01" />
        <path d="M16 10h.01" />
      </svg>
    ),
  },
  {
    label: "Calendar",
    href: "/dashboard/calendar",
    icon: (
      <svg
        className="h-[18px] w-[18px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="18" rx="3" />
        <path d="M16 2v4" />
        <path d="M8 2v4" />
        <path d="M3 10h18" />
      </svg>
    ),
  },
  {
    label: "Bookings",
    href: "/dashboard/bookings",
    icon: (
      <svg
        className="h-[18px] w-[18px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 7v11" />
        <path d="M21 18v-5a2 2 0 0 0-2-2H3" />
        <path d="M7 11V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
        <path d="M3 15h18" />
      </svg>
    ),
  },
  {
    label: "Documents",
    href: "/dashboard/documents",
    icon: (
      <svg
        className="h-[18px] w-[18px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M8 13h8" />
        <path d="M8 17h5" />
      </svg>
    ),
  },
  {
    label: "Users",
    href: "/dashboard/users",
    icon: (
      <svg
        className="h-[18px] w-[18px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": {
    title: "Dashboard",
    subtitle: "Today's overview of bookings, inquiries, invoices, and guests",
  },
  "/dashboard/messages": {
    title: "Messages & Inquiries",
    subtitle: "Manage guest questions, quotes, and blog portal leads",
  },
  "/dashboard/calendar": {
    title: "Calendar",
    subtitle: "Upcoming check-ins, departures, events, and payment due dates",
  },
  "/dashboard/bookings": {
    title: "Bookings",
    subtitle: "Track reservations, room assignments, invoices, and status",
  },
  "/dashboard/documents": {
    title: "Documents & Blogs",
    subtitle: "Partner hotel paperwork, invoices, and published blog drafts",
  },
  "/dashboard/users": {
    title: "Guests & Team",
    subtitle: "VIP travelers, repeat guests, and hotel management staff",
  },
};

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { darkMode, searchQuery, inquiries, notifications } =
    useAppSelector(selectDashboard);
  const auth = useAppSelector(selectAuth);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadInquiries = inquiries.filter((i) => i.status === "Unread").length;
  const unreadNotifs = notifications.filter((n) => !n.read).length;

  const meta = PAGE_TITLES[pathname] ?? PAGE_TITLES["/dashboard"];

  const handleLogout = () => {
    dispatch(logoutUser());
    router.push("/login");
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "bg-[#0d0d14] text-zinc-100" : "bg-[#eceef1] text-[#181726]"
      } p-2 sm:p-3 lg:p-4`}
    >
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-[1520px] gap-3 lg:gap-4">
        {/* Mobile Sidebar Overlay */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Obsidian Floating Sidebar (Reference Style) */}
        <aside
          className={`fixed top-3 bottom-3 left-3 z-50 flex w-[248px] shrink-0 flex-col justify-between rounded-[28px] bg-[#181726] p-5 text-white shadow-2xl transition-transform duration-300 ease-out lg:static lg:translate-x-0 lg:shadow-[0_20px_50px_-24px_rgba(24,23,38,0.65)] ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-[120%]"
          }`}
        >
          <div>
            {/* Brand */}
            <div className="flex items-center justify-between px-2 pt-1 pb-7">
              <Link
                href="/dashboard"
                className="flex flex-col leading-tight focus:outline-none"
              >
                <span className="text-[22px] font-bold tracking-tight text-white">
                  LieArk<span className="text-[#dcf763]">Nest</span>
                </span>
                <span className="mt-0.5 text-[10px] font-medium tracking-[0.14em] text-zinc-400">
                  Hotel management
                </span>
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white lg:hidden"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            {/* Navigation */}
            <nav aria-label="Dashboard navigation" className="space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname.startsWith(item.href);
                const showBadge =
                  item.href === "/dashboard/messages" && unreadInquiries > 0;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`group flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-[#dcf763] font-semibold text-[#181726] shadow-sm"
                        : "text-zinc-300 hover:bg-white/8 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={
                          isActive
                            ? "text-[#181726]"
                            : "text-zinc-400 transition-colors group-hover:text-[#dcf763]"
                        }
                      >
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    {showBadge && (
                      <span
                        className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold ${
                          isActive
                            ? "bg-[#181726] text-[#dcf763]"
                            : "bg-[#dcf763] text-[#181726]"
                        }`}
                      >
                        {unreadInquiries}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Dark Mode Toggle Switch (Reference Feature) */}
            <div className="mt-6 flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
              <span className="flex items-center gap-3 text-sm font-medium text-zinc-300">
                <svg
                  className="h-[18px] w-[18px] text-zinc-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
                Dark
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={darkMode}
                aria-label="Toggle dark theme"
                onClick={() => dispatch(toggleDarkMode())}
                className={`relative inline-flex h-6 w-11 cursor-pointer items-center rounded-full transition-colors duration-300 ${
                  darkMode ? "bg-[#dcf763]" : "bg-white/25"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform duration-300 ${
                    darkMode
                      ? "translate-x-6 !bg-[#181726]"
                      : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Bottom Links */}
          <div className="mt-6 space-y-2 border-t border-white/10 pt-4">
            <Link
              href="/"
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/8 hover:text-white"
            >
              <svg
                className="h-4 w-4 text-zinc-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
              Public Blog Portal
            </Link>

            <div className="flex items-center justify-between gap-2 rounded-2xl bg-white/6 p-2.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#dcf763] text-xs font-bold text-[#181726]">
                  {(auth.email ?? "HM").slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-white">
                    {auth.email ? auth.email.split("@")[0] : "Hotel Manager"}
                  </p>
                  <p className="truncate text-[10px] text-zinc-400">
                    {auth.email ?? "partner@lieark.com"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                title="Logout"
                aria-label="Logout"
                className="cursor-pointer rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Rounded Content Surface */}
        <div
          className={`flex min-w-0 flex-1 flex-col rounded-[28px] transition-colors duration-300 ${
            darkMode
              ? "bg-[#14141f] border border-white/8"
              : "bg-white shadow-[0_14px_40px_-28px_rgba(24,23,38,0.2)]"
          }`}
        >
          {/* Top Header Bar */}
          <header
            className={`flex flex-wrap items-center justify-between gap-4 border-b px-5 py-5 sm:px-8 ${
              darkMode ? "border-white/8" : "border-[#f0f1f4]"
            }`}
          >
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Open navigation menu"
                onClick={() => setMobileMenuOpen(true)}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
                  darkMode
                    ? "border-white/10 text-white hover:bg-white/10"
                    : "border-[#e5e7eb] text-[#181726] hover:bg-[#f4f5f7]"
                }`}
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="4" y1="6" x2="20" y2="6" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="18" x2="20" y2="18" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-bold tracking-tight sm:text-[28px]">
                  {meta.title}
                </h1>
                <p
                  className={`mt-0.5 text-xs sm:text-sm ${
                    darkMode ? "text-zinc-400" : "text-[#6c7080]"
                  }`}
                >
                  {meta.subtitle}
                </p>
              </div>
            </div>

            {/* Search & Notifications */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="relative">
                <svg
                  className={`pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 ${
                    darkMode ? "text-zinc-400" : "text-[#7a7e8f]"
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => dispatch(setDashboardSearch(e.target.value))}
                  placeholder="Search bookings, guests…"
                  aria-label="Search dashboard"
                  className={`h-10 w-44 rounded-full pr-4 pl-10 text-xs transition-all focus:outline-none sm:w-56 sm:text-sm ${
                    darkMode
                      ? "border border-white/10 bg-white/6 text-white placeholder:text-zinc-500 focus:border-[#dcf763]/60"
                      : "bg-[#f4f5f7] text-[#181726] placeholder:text-[#868a9a] focus:ring-2 focus:ring-[#181726]/15"
                  }`}
                />
              </div>

              {/* Notification Popover Button */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen((prev) => !prev)}
                  aria-label="Toggle notifications"
                  className={`relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors ${
                    darkMode
                      ? "border border-white/10 bg-white/6 text-white hover:bg-white/12"
                      : "bg-[#f4f5f7] text-[#181726] hover:bg-[#e8eaef]"
                  }`}
                >
                  <svg
                    className="h-[18px] w-[18px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                  </svg>
                  {unreadNotifs > 0 && (
                    <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-[#dcf763] ring-2 ring-[#181726]" />
                  )}
                </button>

                {notifOpen && (
                  <div
                    className={`animate-modal-in absolute right-0 z-30 mt-2 w-80 overflow-hidden rounded-2xl border shadow-xl ${
                      darkMode
                        ? "border-white/10 bg-[#1a1a28] text-white"
                        : "border-[#e7e9ee] bg-white text-[#181726]"
                    }`}
                  >
                    <div
                      className={`flex items-center justify-between border-b px-4 py-3 ${
                        darkMode ? "border-white/10" : "border-[#f0f1f4]"
                      }`}
                    >
                      <span className="text-sm font-semibold">
                        Notifications ({unreadNotifs})
                      </span>
                      <button
                        type="button"
                        onClick={() => dispatch(markAllNotificationsRead())}
                        className={`cursor-pointer text-[11px] font-semibold underline decoration-[#dcf763] decoration-2 underline-offset-2 ${
                          darkMode ? "text-[#dcf763]" : "text-[#181726]"
                        }`}
                      >
                        Mark all read
                      </button>
                    </div>
                    <div
                      className={`divide-y ${
                        darkMode ? "divide-white/8" : "divide-black/5"
                      }`}
                    >
                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`px-4 py-3 text-xs ${
                            !n.read
                              ? darkMode
                                ? "bg-[#dcf763]/8"
                                : "bg-[#f8fceb]"
                              : ""
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-semibold">{n.title}</p>
                            <span className="shrink-0 text-[10px] opacity-60">
                              {n.time}
                            </span>
                          </div>
                          <p className="mt-0.5 opacity-75">{n.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Main Scrollable Area */}
          <main className="flex-1 p-5 sm:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
