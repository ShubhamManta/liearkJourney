"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCookies } from "react-cookie";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  markAllNotificationsRead,
  selectDashboard,
  setDashboardSearch,
} from "@/redux/features/dashboardSlice";
import { logoutUser, selectAuth } from "@/redux/features/myFunction";
import { useToast } from "@/components/ToastProvider";
import {
  AUTH_COOKIE_LIST,
  AUTH_COOKIE_NAMES,
} from "../../../utils/authCookies";
import { API_ENDPOINTS, buildApiUrl } from "../../../utils/apiEndPoits";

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
        aria-hidden="true"
      >
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
      </svg>
    ),
  },
  {
    label: "Blogs",
    href: "/dashboard/blogs",
    icon: (
      <svg
        className="h-[18px] w-[18px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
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
        aria-hidden="true"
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
        aria-hidden="true"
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
        aria-hidden="true"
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
        aria-hidden="true"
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
        aria-hidden="true"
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
  "/dashboard/blogs": {
    title: "Blogs",
    subtitle: "View published hotel stories and compose new travel journals",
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

const subscribeNoop = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const { searchQuery, inquiries, notifications } =
    useAppSelector(selectDashboard);
  const isClient = useSyncExternalStore(
    subscribeNoop,
    getClientSnapshot,
    getServerSnapshot
  );
  const auth = useAppSelector(selectAuth);
  const [cookies, , removeCookie] = useCookies([...AUTH_COOKIE_LIST]);
  const accessToken =
    (typeof cookies[AUTH_COOKIE_NAMES.accessToken] === "string"
      ? cookies[AUTH_COOKIE_NAMES.accessToken]
      : null) ?? auth.accessToken;
  const hasAccessToken = isClient && Boolean(accessToken);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    if (isClient && !hasAccessToken) {
      router.replace("/login");
    }
  }, [isClient, hasAccessToken, router]);

  const unreadInquiries = inquiries.filter((i) => i.status === "Unread").length;
  const unreadNotifs = notifications.filter((n) => !n.read).length;

  const meta = PAGE_TITLES[pathname] ?? PAGE_TITLES["/dashboard"];

  const userEmail =
    auth.email ??
    (typeof cookies[AUTH_COOKIE_NAMES.email] === "string"
      ? cookies[AUTH_COOKIE_NAMES.email]
      : null);
  const displayName =
    (auth.user && typeof auth.user.name === "string" && auth.user.name) ||
    (userEmail ? userEmail.split("@")[0] : "Hotel Manager");

  const handleLogout = () => {
    if (accessToken) {
      try {
        const logoutUrl = buildApiUrl(API_ENDPOINTS.auth.logout);
        fetch(logoutUrl, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }).catch(() => {});
      } catch {
        // Proceed with local cookie cleanup even if backend logout fails
      }
    }

    for (const cookieName of AUTH_COOKIE_LIST) {
      removeCookie(cookieName, { path: "/" });
    }
    dispatch(logoutUser());
    showToast("Signed out successfully.", "info");
    router.replace("/login");
  };

  if (!hasAccessToken) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#f2f0ea] p-2.5 text-[#171614] sm:p-4">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-[1520px] gap-4">
        {/* Mobile Sidebar Overlay */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-40 bg-[#171614]/25 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Structured Light Sidebar */}
        <aside
          className={`fixed top-3 bottom-3 left-3 z-50 flex w-[252px] shrink-0 flex-col justify-between rounded-[22px] border border-[#dcd6cc] bg-white p-5 shadow-[0_14px_38px_-16px_rgba(23,22,20,0.16)] transition-transform duration-300 ease-out lg:static lg:translate-x-0 ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-[120%]"
          }`}
        >
          <div>
            {/* Brand */}
            <div className="flex items-center justify-between border-b border-[#ebe6dd] px-1.5 pt-1 pb-5">
              <Link
                href="/dashboard"
                className="flex items-center gap-2.5 focus:outline-none"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#c8dbd0] bg-[#edf3ef] text-[#1b4332] shadow-xs">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
                  </svg>
                </span>
                <div className="flex flex-col leading-tight">
                  <span className="font-serif text-[20px] font-semibold tracking-tight text-[#171614]">
                    LieArk<span className="text-[#1b4332]">Nest</span>
                  </span>
                  <span className="text-[10px] font-semibold tracking-[0.14em] text-[#787269] uppercase">
                    Data Workspace
                  </span>
                </div>
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg border border-[#e6e1d8] p-1.5 text-[#5e5a54] hover:bg-[#f7f5f0] hover:text-[#171614] lg:hidden"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            {/* Navigation */}
            <nav
              aria-label="Dashboard navigation"
              className="mt-5 space-y-1.5"
            >
              <p className="px-3 pb-1 text-[10px] font-semibold tracking-[0.16em] text-[#8a847b] uppercase">
                Management
              </p>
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
                    className={`group flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "border-[#c8dbd0] bg-[#edf3ef] font-semibold text-[#1b4332] shadow-[0_3px_10px_-4px_rgba(27,67,50,0.22)]"
                        : "border-transparent text-[#5e5a54] hover:border-[#e6e1d8] hover:bg-[#faf9f6] hover:text-[#171614] hover:shadow-xs"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={
                          isActive
                            ? "text-[#1b4332]"
                            : "text-[#8a847b] transition-colors group-hover:text-[#1b4332]"
                        }
                      >
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    {showBadge && (
                      <span
                        className={`flex h-5 min-w-5 items-center justify-center rounded-full border px-1.5 text-[10px] font-bold ${
                          isActive
                            ? "border-[#1b4332] bg-[#1b4332] text-white"
                            : "border-[#e6d1b3] bg-[#fbf3ea] text-[#9a5b25]"
                        }`}
                      >
                        {unreadInquiries}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Bottom Account Card */}
          <div className="mt-6 space-y-2.5 border-t border-[#ebe6dd] pt-4">
            <Link
              href="/"
              className="flex items-center gap-2.5 rounded-xl border border-transparent px-3 py-2 text-xs font-medium text-[#5e5a54] transition-all hover:border-[#e6e1d8] hover:bg-[#faf9f6] hover:text-[#1b4332]"
            >
              <svg
                className="h-4 w-4 text-[#8a847b]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
              Public Blog Portal
            </Link>

            <div className="flex items-center gap-2.5 rounded-2xl border border-[#dcd6cc] bg-[#faf9f6] p-3 shadow-xs">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#c8dbd0] bg-[#e3ece6] text-xs font-bold text-[#1b4332]">
                {(userEmail ?? "HM").slice(0, 2).toUpperCase()}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[#171614]">
                  {displayName}
                </p>
                <p className="truncate text-[10px] text-[#787269]">
                  {userEmail ?? "partner@lieark.com"}
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Panel */}
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-[22px] border border-[#dcd6cc] bg-white shadow-[0_14px_38px_-16px_rgba(23,22,20,0.14)]">
          {/* Top Navigation Bar */}
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e6e1d8] bg-white px-5 py-4 sm:px-8 sm:py-5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Open navigation menu"
                onClick={() => setMobileMenuOpen(true)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#dcd6cc] bg-[#faf9f6] text-[#171614] shadow-xs hover:bg-white lg:hidden"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <line x1="4" y1="6" x2="20" y2="6" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="18" x2="20" y2="18" />
                </svg>
              </button>
              <div>
                <h1 className="font-serif text-2xl font-medium tracking-tight text-[#171614] sm:text-[28px]">
                  {meta.title}
                </h1>
                <p className="mt-0.5 text-xs text-[#6e6961] sm:text-sm">
                  {meta.subtitle}
                </p>
              </div>
            </div>

            {/* Search, Notifications & Logout */}
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <svg
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8a847b]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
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
                  className="h-10 w-40 rounded-full border border-[#dcd6cc] bg-[#faf9f6] pr-4 pl-10 text-xs text-[#171614] shadow-xs placeholder:text-[#9c958a] transition-all focus:border-[#1b4332] focus:bg-white focus:shadow-sm focus:ring-2 focus:ring-[#1b4332]/12 focus:outline-none sm:w-56 sm:text-sm"
                />
              </div>

              {/* Notification Popover Button */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen((prev) => !prev)}
                  aria-label="Toggle notifications"
                  className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#dcd6cc] bg-[#faf9f6] text-[#5e5a54] shadow-xs transition-all hover:border-[#1b4332]/40 hover:bg-white hover:text-[#1b4332] hover:shadow-sm"
                >
                  <svg
                    className="h-[18px] w-[18px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                  </svg>
                  {unreadNotifs > 0 && (
                    <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-[#9a5b25] ring-2 ring-white" />
                  )}
                </button>

                {notifOpen && (
                  <div className="animate-modal-in absolute right-0 z-30 mt-2 w-80 overflow-hidden rounded-2xl border border-[#dcd6cc] bg-white text-[#171614] shadow-[0_18px_40px_-14px_rgba(23,22,20,0.22)]">
                    <div className="flex items-center justify-between border-b border-[#e6e1d8] bg-[#faf9f6] px-4 py-3">
                      <span className="text-sm font-semibold">
                        Notifications ({unreadNotifs})
                      </span>
                      <button
                        type="button"
                        onClick={() => dispatch(markAllNotificationsRead())}
                        className="cursor-pointer text-[11px] font-semibold text-[#1b4332] hover:underline"
                      >
                        Mark all read
                      </button>
                    </div>
                    <div className="divide-y divide-[#ebe6dd]">
                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`px-4 py-3 text-xs ${
                            !n.read ? "bg-[#f3f7f4]" : "bg-white"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-semibold text-[#171614]">
                              {n.title}
                            </p>
                            <span className="shrink-0 text-[10px] text-[#8a847b]">
                              {n.time}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[#5e5a54]">{n.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Navbar Logout Button */}
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#dcd6cc] bg-white px-4 text-xs font-semibold text-[#4a4640] shadow-xs transition-all hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 hover:shadow-sm sm:text-sm"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </header>

          {/* Main Scrollable Area */}
          <main className="flex-1 bg-[#f7f5f0] p-5 sm:p-7">{children}</main>
        </div>
      </div>
    </div>
  );
}
