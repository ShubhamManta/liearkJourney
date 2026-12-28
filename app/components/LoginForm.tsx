"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCookies } from "react-cookie";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  loginUser,
  selectAuthError,
  selectAuthLoading,
} from "@/redux/features/myFunction";
import { useToast } from "@/components/ToastProvider";
import {
  AUTH_COOKIE_LIST,
  AUTH_COOKIE_NAMES,
  extractAuthSession,
  getAuthCookieOptions,
} from "../../utils/authCookies";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UPPERCASE_REGEX = /[A-Z]/;
const SPECIAL_CHAR_REGEX = /[^A-Za-z0-9\s]/;

export default function LoginForm() {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const isSubmitting = useAppSelector(selectAuthLoading);
  const authError = useAppSelector(selectAuthError);
  const [, setCookie] = useCookies([...AUTH_COOKIE_LIST]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasMinLength = password.length >= 6;
  const hasUppercase = UPPERCASE_REGEX.test(password);
  const hasSpecialChar = SPECIAL_CHAR_REGEX.test(password);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    const passwordErrors: string[] = [];
    if (!hasMinLength) {
      passwordErrors.push("at least 6 characters");
    }
    if (!hasUppercase) {
      passwordErrors.push("one uppercase letter");
    }
    if (!hasSpecialChar) {
      passwordErrors.push("one special character");
    }

    if (passwordErrors.length > 0) {
      setError(`Password must contain ${passwordErrors.join(", ")}.`);
      return;
    }

    try {
      const response = await dispatch(
        loginUser({ email: trimmedEmail, password })
      ).unwrap();

      const session = extractAuthSession(response, trimmedEmail);

      if (!session.accessToken) {
        const missingTokenMsg =
          "Login succeeded, but no access token was returned by the server.";
        setError(missingTokenMsg);
        showToast(missingTokenMsg, "error");
        return;
      }

      const cookieOptions = getAuthCookieOptions();
      setCookie(
        AUTH_COOKIE_NAMES.accessToken,
        session.accessToken,
        cookieOptions
      );
      if (session.refreshToken) {
        setCookie(
          AUTH_COOKIE_NAMES.refreshToken,
          session.refreshToken,
          cookieOptions
        );
      }
      if (session.email) {
        setCookie(AUTH_COOKIE_NAMES.email, session.email, cookieOptions);
      }
      if (session.user) {
        setCookie(
          AUTH_COOKIE_NAMES.user,
          JSON.stringify(session.user),
          cookieOptions
        );
      }

      showToast("Signed in successfully!", "success");
      // Full navigation ensures Next.js proxy.ts receives the fresh cookie
      // and avoids any cached redirect from partialPrefetching/Router Cache.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/dashboard");
    } catch (err) {
      const message =
        typeof err === "string"
          ? err
          : "Invalid email or password. Please try again.";
      setError(message);
      showToast(message, "error");
    }
  };

  const displayedError = error ?? authError;

  return (
    <div className="grid min-h-screen bg-[#faf9f6] lg:grid-cols-12">
      {/* Left Editorial Photography Column */}
      <div className="relative hidden overflow-hidden bg-[#171614] lg:col-span-6 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <Image
          src="/blogs/blogtwo.webp"
          alt="Himalayan wooden cottages covered in fresh snow"
          fill
          priority
          sizes="50vw"
          className="object-cover opacity-75"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171614]/85 via-[#171614]/35 to-[#171614]/45" />

        <Link
          href="/"
          className="relative z-10 inline-flex w-fit items-center gap-2.5 text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur">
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
          <span className="font-serif text-xl font-medium">LieArkJourney</span>
        </Link>

        <div className="relative z-10 max-w-md text-white">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-white/75 uppercase">
            Partner &amp; Traveler Portal
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-tight font-medium">
            Share your hotel&apos;s story with curious travelers.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            Access published dispatches, manage mountain retreat listings, and
            connect with guests exploring Manali, Theog, Auli, and Mussoorie.
          </p>
        </div>
      </div>

      {/* Right Login Form Column */}
      <div className="flex flex-col justify-between px-6 py-8 sm:px-12 lg:col-span-6 lg:px-16 lg:py-12">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#5e5a54] transition-colors hover:text-[#1b4332]"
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
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            Back to Journal
          </Link>

          <span className="font-serif text-lg font-medium text-[#171614] lg:hidden">
            LieArkJourney
          </span>
        </div>

        <div className="mx-auto my-12 w-full max-w-md">
          <div className="mb-8">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9a5b25] uppercase">
              Welcome Back
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#171614]">
              Sign in to your account
            </h1>
            <p className="mt-2 text-sm text-[#5e5a54]">
              Enter your email and password to continue to LieArkJourney.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {displayedError && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {displayedError}
              </div>
            )}

            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
              >
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                aria-required="true"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@hotelname.com"
                className="h-12 w-full rounded-xl border border-[#dfd9ce] bg-white px-4 text-sm text-[#171614] placeholder:text-[#9c958a] transition-colors focus:border-[#1b4332] focus:ring-2 focus:ring-[#1b4332]/15 focus:outline-none"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="login-password"
                  className="block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
                >
                  Password <span className="text-red-600">*</span>
                </label>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  aria-required="true"
                  aria-describedby="login-password-rules"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="h-12 w-full rounded-xl border border-[#dfd9ce] bg-white pr-12 pl-4 text-sm text-[#171614] placeholder:text-[#9c958a] transition-colors focus:border-[#1b4332] focus:ring-2 focus:ring-[#1b4332]/15 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-md p-1.5 text-[#787269] hover:text-[#171614]"
                >
                  {showPassword ? (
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
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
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
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
              <ul
                id="login-password-rules"
                className="mt-2.5 space-y-1 text-xs"
              >
                {[
                  { met: hasMinLength, label: "At least 6 characters" },
                  {
                    met: hasUppercase,
                    label: "At least one uppercase letter (A-Z)",
                  },
                  {
                    met: hasSpecialChar,
                    label: "At least one special character (e.g. !@#$%^&*)",
                  },
                ].map((rule) => (
                  <li
                    key={rule.label}
                    className={`flex items-center gap-1.5 transition-colors ${
                      rule.met ? "text-[#1b4332]" : "text-[#787269]"
                    }`}
                  >
                    <svg
                      className="h-3.5 w-3.5 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {rule.met ? (
                        <path d="M20 6 9 17l-5-5" />
                      ) : (
                        <circle cx="12" cy="12" r="4" />
                      )}
                    </svg>
                    <span>{rule.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1b4332] px-6 text-sm font-semibold text-[#faf9f6] shadow-xs transition-all hover:bg-[#143326] active:scale-[0.99] disabled:opacity-60"
            >
              {isSubmitting ? "Signing in…" : "Login"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#5e5a54]">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="font-semibold text-[#1b4332] underline-offset-4 transition-colors hover:text-[#143326] hover:underline"
            >
              Register / Sign up
            </Link>
          </p>

          <p className="mt-4 text-center text-xs text-[#787269]">
            Your session is secured with cookies and verified against the
            LieArk Backend API.
          </p>
        </div>

        <p className="text-center text-xs text-[#9c958a] lg:text-left">
          &copy; 2026 LieArkJourney · Travel Hotel Booking Portal
        </p>
      </div>
    </div>
  );
}
