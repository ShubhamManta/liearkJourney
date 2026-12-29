"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCookies } from "react-cookie";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  logoutUser,
  markAllCrmNotificationsRead,
  selectAuth,
  selectCrmCalls,
  selectCrmLeads,
  selectCrmNotifications,
} from "@/redux/features/myFunction";
import { useToast } from "@/components/ToastProvider";
import {
  AUTH_COOKIE_LIST,
  AUTH_COOKIE_NAMES,
} from "../../../utils/authCookies";
import { API_ENDPOINTS, buildApiUrl } from "../../../utils/apiEndPoits";

interface NavItem {
  label: string;
  href: string;
  badgeKey?: "leads" | "calls";
  icon: React.ReactNode;
}

const NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: "Overview",
    items: [
      {
        label: "Dashboard",
        href: "/dashboard",
        icon: (
          <svg
            className="h-[18px] w-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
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
        label: "Leads",
        href: "/dashboard/leads",
        badgeKey: "leads",
        icon: (
          <svg
            className="h-[18px] w-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <line x1="19" y1="8" x2="19" y2="14" />
            <line x1="22" y1="11" x2="16" y2="11" />
          </svg>
        ),
      },
      {
        label: "Contacts",
        href: "/dashboard/contacts",
        icon: (
          <svg
            className="h-[18px] w-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        ),
      },
      {
        label: "Calls",
        href: "/dashboard/calls",
        badgeKey: "calls",
        icon: (
          <svg
            className="h-[18px] w-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72" />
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
            strokeWidth="1.9"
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
    ],
  },
  {
    title: "Catalog & Content",
    items: [
      {
        label: "Packages",
        href: "/dashboard/packages",
        icon: (
          <svg
            className="h-[18px] w-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
            <line x1="9" y1="3" x2="9" y2="18" />
            <line x1="15" y1="6" x2="15" y2="21" />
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
            strokeWidth="1.9"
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
        label: "Calendar",
        href: "/dashboard/calendar",
        icon: (
          <svg
            className="h-[18px] w-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="18" rx="3" />
            <path d="M16 2v4M8 2v4M3 10h18" />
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
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        ),
      },
    ],
  },
  {
    title: "Workspace",
    items: [
      {
        label: "Team",
        href: "/dashboard/users",
        icon: (
          <svg
            className="h-[18px] w-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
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
      {
        label: "Documents",
        href: "/dashboard/documents",
        icon: (
          <svg
            className="h-[18px] w-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6M8 13h8M8 17h5" />
          </svg>
        ),
      },
      {
        label: "Profile",
        href: "/dashboard/profile",
        icon: (
          <svg
            className="h-[18px] w-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M20 21a8 8 0 1 0-16 0" />
          </svg>
        ),
      },
    ],
  },
];

const ROUTE_TITLES: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": {
    title: "Dashboard",
    subtitle: "Your daily pulse across leads, stays, calls & bookings",
  },
  "/dashboard/leads": {
    title: "Leads",
    subtitle: "Track, qualify, and assign incoming travel inquiries",
  },
  "/dashboard/contacts": {
    title: "Contacts",
    subtitle: "Verified travelers segmented by Hot, Warm & Cold quality",
  },
  "/dashboard/calls": {
    title: "Calls",
    subtitle: "Follow-ups organized across Overdue, Today & Upcoming",
  },
  "/dashboard/bookings": {
    title: "Bookings",
    subtitle: "Confirmed trips, collected revenue, and balance tracking",
  },
  "/dashboard/packages": {
    title: "Packages Hub",
    subtitle: "Destinations, reusable day library, cities & JSON import",
  },
  "/dashboard/blogs": {
    title: "Blogs",
    subtitle: "View published hotel stories and compose new travel journals",
  },
  "/dashboard/calendar": {
    title: "Calendar",
    subtitle: "Upcoming check-ins, attendance, and departures",
  },
  "/dashboard/messages": {
    title: "Messages",
    subtitle: "Guest conversations and portal inquiries",
  },
  "/dashboard/users": {
    title: "Team & Roles",
    subtitle: "Manage staff, managers, and access",
  },
  "/dashboard/documents": {
    title: "Documents & Payroll",
    subtitle: "Partner files, invoices, and payroll records",
  },
  "/dashboard/profile": {
    title: "My Profile",
    subtitle: "Registered account details, linked hotel & active session",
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
  const notifications = useAppSelector(selectCrmNotifications);
  const leads = useAppSelector(selectCrmLeads);
  const calls = useAppSelector(selectCrmCalls);
  const auth = useAppSelector(selectAuth);
  const [cookies, , removeCookie] = useCookies([...AUTH_COOKIE_LIST]);
  const isClient = useSyncExternalStore(
    subscribeNoop,
    getClientSnapshot,
    getServerSnapshot
  );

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

  const unreadCount = notifications.filter((n) => !n.read).length;
  const pendingCallsCount = calls.filter((c) => !c.done).length;
  const meta = ROUTE_TITLES[pathname] ?? ROUTE_TITLES["/dashboard"];

  const userEmail =
    auth.email ??
    (typeof cookies[AUTH_COOKIE_NAMES.email] === "string"
      ? cookies[AUTH_COOKIE_NAMES.email]
      : null);
  const displayName =
    (auth.user && typeof auth.user.name === "string" && auth.user.name) ||
    (userEmail ? userEmail.split("@")[0] : "LieArk Manager");

  const handleLogout = async () => {
    try {
      if (accessToken) {
        await fetch(buildApiUrl(API_ENDPOINTS.auth.logout), {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }).catch(() => {});
      }
    } finally {
      AUTH_COOKIE_LIST.forEach((name) => removeCookie(name, { path: "/" }));
      dispatch(logoutUser());
      showToast("Signed out successfully.", "success");
      router.replace("/login");
    }
  };

  if (!isClient) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#eef4ff] via-[#f4f7fc] to-[#eef2ff] text-sm font-medium text-[#64748b]">
        Loading LieArk CRM…
      </div>
    );
  }

  const renderSidebarContent = (onNavigate?: () => void) => (
    <div className="flex h-full flex-col">
      {/* Brand Lockup */}
      <div className="flex items-center justify-between px-5 pt-5 pb-4">
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563eb] via-[#3b82f6] to-[#4f46e5] text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.65)] transition-transform group-hover:scale-105">
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="12 2 19 21 12 17 5 21 12 2" />
            </svg>
          </span>
          <div className="leading-none">
            <span className="block text-[15px] font-extrabold tracking-tight text-[#0f172a]">
              LieArk CRM
            </span>
            <span className="mt-1 block text-[10px] font-bold tracking-[0.16em] text-[#64748b] uppercase">
              Travel Suite
            </span>
          </div>
        </Link>

        {onNavigate && (
          <button
            type="button"
            onClick={onNavigate}
            aria-label="Close navigation"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#e2e8f0] text-[#475569] hover:bg-[#f1f5f9] lg:hidden"
          >
            ×
          </button>
        )}
      </div>

      {/* Scrollable Navigation Groups */}
      <nav
        aria-label="Sidebar Navigation"
        className="flex-1 space-y-5 overflow-y-auto px-3.5 py-2"
      >
        {NAV_GROUPS.map((group) => (
          <div key={group.title}>
            <p className="mb-1.5 px-3 text-[10px] font-bold tracking-[0.16em] text-[#94a3b8] uppercase">
              {group.title}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname.startsWith(item.href);
                const badgeCount =
                  item.badgeKey === "leads"
                    ? leads.length
                    : item.badgeKey === "calls"
                      ? pendingCallsCount
                      : 0;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    className={`group flex items-center justify-between gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-[#2563eb] via-[#3b82f6] to-[#4f46e5] text-white shadow-[0_10px_20px_-10px_rgba(37,99,235,0.75)]"
                        : "text-[#475569] hover:bg-gradient-to-r hover:from-[#eff6ff] hover:to-[#eef2ff] hover:text-[#1d4ed8]"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={
                          isActive
                            ? "text-white"
                            : "text-[#64748b] group-hover:text-[#2563eb]"
                        }
                      >
                        {item.icon}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </span>
                    {badgeCount > 0 && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          isActive
                            ? "bg-white/20 text-white"
                            : item.badgeKey === "calls"
                              ? "bg-[#fef3c7] text-[#b45309]"
                              : "bg-[#dbeafe] text-[#1d4ed8]"
                        }`}
                      >
                        {badgeCount}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Profile & Logout Card */}
      <div className="border-t border-[#e2e8f0]/80 p-3.5">
        <div className="rounded-2xl border border-[#dbeafe] bg-gradient-to-br from-[#eff6ff] via-white to-[#eef2ff] p-3 shadow-xs">
          <Link
            href="/dashboard/profile"
            onClick={onNavigate}
            className="flex items-center gap-2.5 rounded-xl p-1 transition-colors hover:bg-white/70"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#4f46e5] text-xs font-extrabold text-white shadow-xs">
              {displayName.charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-[#0f172a]">
                {displayName}
              </p>
              <p className="truncate text-[10px] font-medium text-[#64748b]">
                {userEmail ?? "View profile"}
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-2.5 flex h-8 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#fecdd3] bg-white text-[11px] font-bold text-rose-600 transition-colors hover:bg-rose-50"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Sign out
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f4f7fc] bg-[radial-gradient(ellipse_at_top_right,_rgba(59,130,246,0.10),_transparent_42%),radial-gradient(ellipse_at_bottom_left,_rgba(79,70,229,0.08),_transparent_42%)] text-[#0f172a]">
      {/* Desktop Fixed Left Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[256px] border-r border-[#e2e8f0]/90 bg-gradient-to-b from-white via-[#fafcff] to-[#f1f5fe] shadow-[4px_0_24px_-16px_rgba(15,23,42,0.12)] lg:block">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-[#0f172a]/45 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 h-full w-[264px] border-r border-[#e2e8f0] bg-gradient-to-b from-white via-[#fafcff] to-[#f1f5fe] shadow-2xl">
            {renderSidebarContent(() => setMobileMenuOpen(false))}
          </aside>
        </div>
      )}

      {/* Right Main Column */}
      <div className="flex min-h-screen flex-col lg:pl-[256px]">
        {/* Frosted Top Utility Bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-[#e2e8f0]/80 bg-white/80 px-4 backdrop-blur-md sm:px-7">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#e2e8f0] bg-white text-[#334155] shadow-xs hover:bg-[#f1f5f9] lg:hidden"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>

            <div className="min-w-0">
              <h2 className="truncate text-base font-extrabold tracking-tight text-[#0f172a] sm:text-[17px]">
                {meta.title}
              </h2>
              <p className="hidden truncate text-[11px] font-medium text-[#64748b] sm:block">
                {meta.subtitle}
              </p>
            </div>
          </div>

          <div className="relative flex shrink-0 items-center gap-2">
            <Link
              href="/dashboard/leads"
              className="hidden h-9 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#2563eb] via-[#3b82f6] to-[#4f46e5] px-4 text-xs font-bold text-white shadow-[0_6px_16px_-6px_rgba(37,99,235,0.7)] transition-all hover:brightness-105 sm:inline-flex"
            >
              <span>+ New Lead</span>
            </Link>

            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="Toggle notifications"
              className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#e2e8f0] bg-white text-[#475569] shadow-xs transition-colors hover:border-[#bfdbfe] hover:bg-[#eff6ff] hover:text-[#2563eb]"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
              )}
            </button>

            <Link
              href="/"
              title="Public Site"
              className="hidden h-9 items-center rounded-xl border border-[#e2e8f0] bg-white px-3.5 text-xs font-bold text-[#334155] shadow-xs transition-colors hover:border-[#bfdbfe] hover:text-[#2563eb] md:inline-flex"
            >
              Public Site
            </Link>

            {notifOpen && (
              <div className="absolute top-11 right-0 z-50 w-80 overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-[#f1f5f9] bg-gradient-to-r from-[#eff6ff] to-[#eef2ff] px-4 py-3">
                  <span className="text-xs font-bold text-[#0f172a]">
                    Notifications ({unreadCount} unread)
                  </span>
                  <button
                    type="button"
                    onClick={() => dispatch(markAllCrmNotificationsRead())}
                    className="cursor-pointer text-[11px] font-bold text-[#2563eb] hover:underline"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="max-h-72 divide-y divide-[#f1f5f9] overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`px-4 py-3 text-xs ${n.read ? "bg-white" : "bg-[#eff6ff]/45"}`}
                    >
                      <p className="font-bold text-[#0f172a]">{n.title}</p>
                      <p className="mt-0.5 text-[#64748b]">{n.detail}</p>
                      <p className="mt-1 text-[10px] text-[#94a3b8]">
                        {n.time}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Main Workspace Canvas */}
        <main className="mx-auto w-full max-w-[1320px] flex-1 px-4 py-6 sm:px-7">
          {children}
        </main>
      </div>
    </div>
  );
}
