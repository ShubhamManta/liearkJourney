"use client";

import { useEffect } from "react";
import { CookiesProvider, useCookies } from "react-cookie";
import { useAppDispatch } from "@/redux/hooks";
import { hydrateAuth } from "@/redux/features/myFunction";
import {
  AUTH_COOKIE_LIST,
  AUTH_COOKIE_NAMES,
  parseAuthUserCookie,
} from "../../utils/authCookies";

function AuthCookieHydrator() {
  const dispatch = useAppDispatch();
  const [cookies] = useCookies([...AUTH_COOKIE_LIST]);

  const accessToken =
    typeof cookies[AUTH_COOKIE_NAMES.accessToken] === "string"
      ? cookies[AUTH_COOKIE_NAMES.accessToken]
      : null;
  const refreshToken =
    typeof cookies[AUTH_COOKIE_NAMES.refreshToken] === "string"
      ? cookies[AUTH_COOKIE_NAMES.refreshToken]
      : null;
  const email =
    typeof cookies[AUTH_COOKIE_NAMES.email] === "string"
      ? cookies[AUTH_COOKIE_NAMES.email]
      : null;
  const rawUser = cookies[AUTH_COOKIE_NAMES.user];

  useEffect(() => {
    const user = parseAuthUserCookie(rawUser);
    dispatch(
      hydrateAuth({
        accessToken,
        refreshToken,
        email,
        user,
      })
    );
  }, [dispatch, accessToken, refreshToken, email, rawUser]);

  return null;
}

export default function AppCookiesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CookiesProvider defaultSetOptions={{ path: "/" }}>
      <AuthCookieHydrator />
      {children}
    </CookiesProvider>
  );
}
