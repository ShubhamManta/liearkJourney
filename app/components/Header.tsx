"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { useCookies } from "react-cookie";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { logoutUser, selectAuth } from "@/redux/features/myFunction";
import { AUTH_COOKIE_LIST } from "../../utils/authCookies";

const emptySubscribe = () => () => {};

interface HeaderProps {
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

export default function Header({ onRefresh, isRefreshing }: HeaderProps) {
  const auth = useAppSelector(selectAuth);
  const dispatch = useAppDispatch();
  const [, , removeCookie] = useCookies([...AUTH_COOKIE_LIST]);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const showAuthenticated = isClient && auth.isAuthenticated;

  const handleLogout = () => {
    for (const cookieName of AUTH_COOKIE_LIST) {
      removeCookie(cookieName, { path: "/" });
    }
    dispatch(logoutUser());
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#e7e2d9] bg-[#faf9f6]/92 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand Masthead */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1b4332] text-[#faf9f6] transition-transform duration-300 group-hover:scale-105">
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
              <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
            </svg>
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-xl font-semibold tracking-tight text-[#171614]">
              LieArkJourney
            </span>
            <span className="mt-0.5 text-[10px] font-medium tracking-[0.2em] text-[#6d685f] uppercase">
              Travel Hotel Journal
            </span>
          </div>
        </Link>

        {/* Center Editorial Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          <Link
            href="/#featured"
            className="text-sm font-medium text-[#4a4640] transition-colors hover:text-[#1b4332]"
          >
            Featured
          </Link>
          <Link
            href="/blogs"
            className="text-sm font-medium text-[#4a4640] transition-colors hover:text-[#1b4332]"
          >
            All Blogs
          </Link>
          <Link
            href="/#partners"
            className="text-sm font-medium text-[#4a4640] transition-colors hover:text-[#1b4332]"
          >
            Partner Hotels
          </Link>
          <Link
            href="/dashboard"
            prefetch={false}
            className="text-sm font-medium text-[#4a4640] transition-colors hover:text-[#1b4332]"
          >
            Dashboard
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              disabled={isRefreshing}
              title="Refresh hotel stories"
              className="hidden h-9 items-center gap-1.5 rounded-full border border-[#dfd9ce] bg-white px-3.5 text-xs font-medium text-[#4a4640] transition-colors hover:border-[#1b4332]/40 hover:text-[#1b4332] disabled:opacity-50 sm:inline-flex"
            >
              <svg
                className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                <path d="M21 3v6h-6" />
              </svg>
              <span>{isRefreshing ? "Syncing" : "Refresh"}</span>
            </button>
          )}

          {showAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link
                href="/dashboard"
                className="inline-flex h-9 items-center justify-center rounded-full bg-[#dcf763] px-4 text-xs font-semibold text-[#181726] transition-transform hover:brightness-95"
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex h-9 items-center justify-center rounded-full border border-[#d6d0c4] bg-white px-4 text-xs font-semibold text-[#171614] transition-colors hover:bg-[#f3f0ea]"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="inline-flex h-9 items-center justify-center gap-2 rounded-full bg-[#1b4332] px-5 text-xs font-semibold tracking-wide text-[#faf9f6] shadow-xs transition-all hover:bg-[#143326] active:scale-[0.98]"
            >
              <span>Login</span>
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
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
