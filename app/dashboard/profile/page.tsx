"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCookies } from "react-cookie";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  fetchCurrentUserProfile,
  logoutUser,
  selectAuth,
  selectProfileData,
  selectProfileError,
  selectProfileLoading,
} from "@/redux/features/myFunction";
import { useToast } from "@/components/ToastProvider";
import {
  AUTH_COOKIE_LIST,
  AUTH_COOKIE_NAMES,
  parseAuthUserCookie,
} from "../../../utils/authCookies";
import { API_ENDPOINTS, buildApiUrl } from "../../../utils/apiEndPoits";

function formatDate(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function asString(value: unknown): string | null {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  return null;
}

function maskToken(token: string | null): string {
  if (!token) return "Not available";
  if (token.length <= 16) return "••••••••••••";
  return `${token.slice(0, 10)}••••••••${token.slice(-6)}`;
}

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { showToast } = useToast();
  const auth = useAppSelector(selectAuth);
  const apiProfile = useAppSelector(selectProfileData);
  const isLoading = useAppSelector(selectProfileLoading);
  const error = useAppSelector(selectProfileError);

  const [cookies, , removeCookie] = useCookies([...AUTH_COOKIE_LIST]);
  const accessToken =
    typeof cookies[AUTH_COOKIE_NAMES.accessToken] === "string"
      ? cookies[AUTH_COOKIE_NAMES.accessToken]
      : auth.accessToken;
  const refreshToken =
    typeof cookies[AUTH_COOKIE_NAMES.refreshToken] === "string"
      ? cookies[AUTH_COOKIE_NAMES.refreshToken]
      : auth.refreshToken;
  const cookieEmail =
    typeof cookies[AUTH_COOKIE_NAMES.email] === "string"
      ? cookies[AUTH_COOKIE_NAMES.email]
      : null;
  const rawCookieUser = cookies[AUTH_COOKIE_NAMES.user];

  useEffect(() => {
    if (accessToken) {
      dispatch(fetchCurrentUserProfile({ accessToken }));
    }
  }, [dispatch, accessToken]);

  const mergedUser = useMemo<Record<string, unknown>>(() => {
    const cookieUser = parseAuthUserCookie(rawCookieUser);
    return {
      ...(cookieUser ?? {}),
      ...(auth.user ?? {}),
      ...(apiProfile ?? {}),
    };
  }, [rawCookieUser, auth.user, apiProfile]);

  const hotel =
    mergedUser.hotel &&
    typeof mergedUser.hotel === "object" &&
    !Array.isArray(mergedUser.hotel)
      ? (mergedUser.hotel as Record<string, unknown>)
      : null;

  const email =
    asString(mergedUser.email) ?? auth.email ?? cookieEmail ?? "Unknown email";
  const displayName =
    asString(mergedUser.name) ??
    asString(mergedUser.fullName) ??
    asString(hotel?.name) ??
    email.split("@")[0];
  const userId = asString(mergedUser.id) ?? asString(mergedUser.userId);
  const role = asString(mergedUser.role) ?? "HOTEL_USER";
  const hotelId =
    asString(mergedUser.hotelId) ??
    asString(mergedUser.hotel_id) ??
    asString(hotel?.id);
  const isActive =
    typeof mergedUser.isActive === "boolean"
      ? mergedUser.isActive
      : typeof mergedUser.status === "string"
        ? mergedUser.status.toUpperCase() === "ACTIVE"
        : true;
  const createdAt = formatDate(mergedUser.createdAt);
  const updatedAt = formatDate(mergedUser.updatedAt);

  const hotelImage = asString(hotel?.imageUrl);
  const hotelAmenities = Array.isArray(hotel?.amenities)
    ? hotel.amenities.filter((item): item is string => typeof item === "string")
    : [];

  // Capture any additional scalar fields returned by /api/v1/auth/me dynamically
  const reservedKeys = new Set([
    "id",
    "userId",
    "name",
    "fullName",
    "email",
    "role",
    "hotelId",
    "hotel_id",
    "hotel",
    "isActive",
    "status",
    "createdAt",
    "updatedAt",
    "password",
    "passwordHash",
    "refreshToken",
    "accessToken",
  ]);
  const extraFields = Object.entries(mergedUser).filter(
    ([key, value]) =>
      !reservedKeys.has(key) &&
      (typeof value === "string" ||
        typeof value === "number" ||
        typeof value === "boolean")
  );

  const copyValue = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(`${label} copied to clipboard`, "success");
    } catch {
      showToast(`Could not copy ${label}`, "error");
    }
  };

  const handleRefresh = () => {
    dispatch(fetchCurrentUserProfile({ accessToken: accessToken ?? undefined }));
  };

  const handleLogout = async () => {
    try {
      if (accessToken) {
        await fetch(buildApiUrl(API_ENDPOINTS.auth.logout), {
          method: "POST",
          headers: { Authorization: `Bearer ${accessToken}` },
        }).catch(() => {});
      }
    } finally {
      AUTH_COOKIE_LIST.forEach((name) => removeCookie(name, { path: "/" }));
      dispatch(logoutUser());
      showToast("Signed out successfully.", "success");
      router.replace("/login");
    }
  };

  return (
    <div className="space-y-6">
      {/* Error Banner */}
      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-3.5 text-xs font-medium text-rose-700 shadow-xs"
        >
          <span>
            {error} — showing cached session details from your login cookies.
          </span>
          <button
            type="button"
            onClick={handleRefresh}
            className="cursor-pointer rounded-full border border-rose-200 bg-white px-4 py-1 text-xs font-bold text-rose-700 hover:bg-rose-100"
          >
            Retry
          </button>
        </div>
      )}

      {/* Profile Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#091a33] via-[#0f2c59] to-[#1e3a8a] p-6 text-white shadow-[0_22px_45px_-20px_rgba(15,34,57,0.7)] sm:p-8">
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#38bdf8]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-56 w-56 rounded-full bg-[#6366f1]/25 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-white/25 bg-gradient-to-br from-[#3b82f6] to-[#6366f1] text-2xl font-extrabold text-white shadow-lg sm:h-20 sm:w-20 sm:text-3xl">
              {displayName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="truncate text-xl font-extrabold tracking-tight sm:text-2xl">
                  {displayName}
                </h1>
                <span className="rounded-full border border-white/20 bg-white/15 px-3 py-0.5 text-[11px] font-bold tracking-wide uppercase backdrop-blur-sm">
                  {role}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                    isActive
                      ? "border-[#34d399]/40 bg-[#065f46]/60 text-[#6ee7b7]"
                      : "border-rose-400/40 bg-rose-900/50 text-rose-200"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive ? "bg-[#34d399]" : "bg-rose-400"
                    }`}
                  />
                  {isActive ? "Active" : "Inactive"}
                </span>
              </div>
              <p className="mt-1 truncate text-sm text-[#bfdbfe]">{email}</p>
              {asString(hotel?.name) && (
                <p className="mt-1 text-xs font-medium text-white/80">
                  Linked Property: {asString(hotel?.name)}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={isLoading}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20 disabled:opacity-60"
            >
              <svg
                className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                <path d="M21 3v6h-6" />
              </svg>
              {isLoading ? "Syncing…" : "Refresh"}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 px-4 text-xs font-bold text-white shadow-md transition-all hover:brightness-105"
            >
              Sign out
            </button>
          </div>
        </div>
      </section>

      {/* Main Details Grid */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Account Details Card */}
        <section className="rounded-2xl border border-[#bfdbfe] bg-gradient-to-br from-white via-[#f9fbff] to-[#eff6ff]/60 p-6 shadow-[0_12px_32px_-20px_rgba(37,99,235,0.25)] lg:col-span-2">
          <div className="flex items-center justify-between gap-3 border-b border-[#e2e8f0] pb-4">
            <div>
              <h2 className="text-base font-extrabold text-[#0f172a]">
                Registered Account Details
              </h2>
              <p className="text-xs text-[#64748b]">
                Live profile fetched from{" "}
                <code className="font-mono text-[11px] text-[#2563eb]">
                  GET /api/v1/auth/me
                </code>
              </p>
            </div>
            <span className="rounded-full bg-[#dbeafe] px-3 py-1 text-[11px] font-bold text-[#1d4ed8]">
              {apiProfile ? "Synced" : isLoading ? "Loading…" : "Session"}
            </span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-xs">
              <p className="text-[11px] font-bold tracking-wide text-[#64748b] uppercase">
                Email Address
              </p>
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <p className="truncate text-sm font-bold text-[#0f172a]">
                  {email}
                </p>
                <button
                  type="button"
                  onClick={() => copyValue("Email", email)}
                  className="shrink-0 cursor-pointer rounded-lg bg-[#eff6ff] px-2.5 py-1 text-[10px] font-bold text-[#2563eb] hover:bg-[#dbeafe]"
                >
                  Copy
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-xs">
              <p className="text-[11px] font-bold tracking-wide text-[#64748b] uppercase">
                Role
              </p>
              <p className="mt-1.5 text-sm font-bold text-[#0f172a]">{role}</p>
            </div>

            <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-xs">
              <p className="text-[11px] font-bold tracking-wide text-[#64748b] uppercase">
                User ID
              </p>
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <p className="truncate font-mono text-xs font-semibold text-[#0f172a]">
                  {userId ?? "Not provided"}
                </p>
                {userId && (
                  <button
                    type="button"
                    onClick={() => copyValue("User ID", userId)}
                    className="shrink-0 cursor-pointer rounded-lg bg-[#eff6ff] px-2.5 py-1 text-[10px] font-bold text-[#2563eb] hover:bg-[#dbeafe]"
                  >
                    Copy
                  </button>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-xs">
              <p className="text-[11px] font-bold tracking-wide text-[#64748b] uppercase">
                Hotel ID
              </p>
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <p className="truncate font-mono text-xs font-semibold text-[#0f172a]">
                  {hotelId ?? "Not linked"}
                </p>
                {hotelId && (
                  <button
                    type="button"
                    onClick={() => copyValue("Hotel ID", hotelId)}
                    className="shrink-0 cursor-pointer rounded-lg bg-[#eff6ff] px-2.5 py-1 text-[10px] font-bold text-[#2563eb] hover:bg-[#dbeafe]"
                  >
                    Copy
                  </button>
                )}
              </div>
            </div>

            {createdAt && (
              <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-xs">
                <p className="text-[11px] font-bold tracking-wide text-[#64748b] uppercase">
                  Registered On
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0f172a]">
                  {createdAt}
                </p>
              </div>
            )}

            {updatedAt && (
              <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-xs">
                <p className="text-[11px] font-bold tracking-wide text-[#64748b] uppercase">
                  Last Updated
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0f172a]">
                  {updatedAt}
                </p>
              </div>
            )}

            {extraFields.map(([key, value]) => (
              <div
                key={key}
                className="rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-xs"
              >
                <p className="text-[11px] font-bold tracking-wide text-[#64748b] uppercase">
                  {key.replace(/([A-Z])/g, " $1").trim()}
                </p>
                <p className="mt-1.5 truncate text-sm font-semibold text-[#0f172a]">
                  {String(value)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Session & Security Card */}
        <section className="rounded-2xl border border-[#c7d2fe] bg-gradient-to-br from-white via-[#f7f8ff] to-[#eef2ff]/80 p-6 shadow-[0_12px_32px_-20px_rgba(79,70,229,0.22)]">
          <h2 className="text-base font-extrabold text-[#0f172a]">
            Session &amp; Security
          </h2>
          <p className="mt-0.5 text-xs text-[#64748b]">
            Active authentication tokens stored in browser cookies
          </p>

          <div className="mt-4 space-y-3">
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-3.5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#64748b] uppercase">
                  Access Token
                </span>
                <span className="rounded-full bg-[#d1fae5] px-2 py-0.5 text-[10px] font-bold text-[#047857]">
                  {accessToken ? "Active" : "Missing"}
                </span>
              </div>
              <p className="mt-1.5 truncate font-mono text-[11px] text-[#334155]">
                {maskToken(accessToken)}
              </p>
            </div>

            <div className="rounded-xl border border-[#e2e8f0] bg-white p-3.5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#64748b] uppercase">
                  Refresh Token
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    refreshToken
                      ? "bg-[#dbeafe] text-[#1d4ed8]"
                      : "bg-[#f1f5f9] text-[#64748b]"
                  }`}
                >
                  {refreshToken ? "Stored" : "None"}
                </span>
              </div>
              <p className="mt-1.5 truncate font-mono text-[11px] text-[#334155]">
                {maskToken(refreshToken)}
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-2 border-t border-[#e2e8f0] pt-4">
            <p className="text-[11px] font-bold tracking-wide text-[#64748b] uppercase">
              Quick Actions
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/dashboard/blogs"
                className="flex h-9 items-center justify-center rounded-xl border border-[#cbd5e1] bg-white text-xs font-bold text-[#0f172a] hover:border-[#93c5fd] hover:text-[#2563eb]"
              >
                My Blogs
              </Link>
              <Link
                href="/dashboard/bookings"
                className="flex h-9 items-center justify-center rounded-xl border border-[#cbd5e1] bg-white text-xs font-bold text-[#0f172a] hover:border-[#93c5fd] hover:text-[#2563eb]"
              >
                Bookings
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Linked Hotel / Property Card (if returned by API or cookie) */}
      {hotel && (
        <section className="rounded-2xl border border-[#a7f3d0] bg-gradient-to-br from-white via-[#f5fdfa] to-[#ecfdf5]/70 p-6 shadow-[0_12px_32px_-20px_rgba(5,150,105,0.22)]">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            {hotelImage && /^https?:\/\//i.test(hotelImage) && (
              <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-2xl border border-[#bbf7d0] bg-white sm:w-48">
                <Image
                  src={hotelImage}
                  alt={asString(hotel.name) ?? "Registered hotel"}
                  fill
                  unoptimized
                  sizes="192px"
                  className="object-cover"
                />
              </div>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#d1fae5] px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#047857] uppercase">
                  Registered Hotel
                </span>
                {asString(hotel.starRating) && (
                  <span className="rounded-full bg-[#fef3c7] px-2.5 py-0.5 text-[10px] font-bold text-[#b45309]">
                    ★ {asString(hotel.starRating)} Star
                  </span>
                )}
              </div>

              <h2 className="mt-2 text-lg font-extrabold text-[#0f172a]">
                {asString(hotel.name) ?? "Partner Property"}
              </h2>

              {asString(hotel.description) && (
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  {asString(hotel.description)}
                </p>
              )}

              <div className="mt-3 grid gap-3 text-xs sm:grid-cols-3">
                {asString(hotel.city) && (
                  <div className="rounded-xl border border-[#d1fae5] bg-white px-3.5 py-2.5">
                    <p className="text-[10px] font-bold text-[#64748b] uppercase">
                      Location
                    </p>
                    <p className="mt-0.5 font-bold text-[#0f172a]">
                      {[asString(hotel.city), asString(hotel.country)]
                        .filter(Boolean)
                        .join(", ")}
                    </p>
                  </div>
                )}
                {asString(hotel.address) && (
                  <div className="rounded-xl border border-[#d1fae5] bg-white px-3.5 py-2.5 sm:col-span-2">
                    <p className="text-[10px] font-bold text-[#64748b] uppercase">
                      Address
                    </p>
                    <p className="mt-0.5 font-semibold text-[#0f172a]">
                      {asString(hotel.address)}
                    </p>
                  </div>
                )}
                {asString(hotel.pricePerNight) && (
                  <div className="rounded-xl border border-[#d1fae5] bg-white px-3.5 py-2.5">
                    <p className="text-[10px] font-bold text-[#64748b] uppercase">
                      Price / Night
                    </p>
                    <p className="mt-0.5 font-bold text-[#047857]">
                      ₹{asString(hotel.pricePerNight)}
                    </p>
                  </div>
                )}
                {asString(hotel.totalRooms) && (
                  <div className="rounded-xl border border-[#d1fae5] bg-white px-3.5 py-2.5">
                    <p className="text-[10px] font-bold text-[#64748b] uppercase">
                      Total Rooms
                    </p>
                    <p className="mt-0.5 font-bold text-[#0f172a]">
                      {asString(hotel.totalRooms)} rooms
                    </p>
                  </div>
                )}
              </div>

              {hotelAmenities.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {hotelAmenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="rounded-full border border-[#bbf7d0] bg-white px-3 py-1 text-[11px] font-semibold text-[#047857]"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
