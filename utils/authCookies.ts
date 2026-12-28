export const AUTH_COOKIE_NAMES = {
  accessToken: "lieark_access_token",
  refreshToken: "lieark_refresh_token",
  email: "lieark_user_email",
  user: "lieark_user",
} as const;

export const AUTH_COOKIE_LIST = [
  AUTH_COOKIE_NAMES.accessToken,
  AUTH_COOKIE_NAMES.refreshToken,
  AUTH_COOKIE_NAMES.email,
  AUTH_COOKIE_NAMES.user,
] as const;

export interface ParsedAuthCookies {
  accessToken: string | null;
  refreshToken: string | null;
  email: string | null;
  user: Record<string, unknown> | null;
}

export function getAuthCookieOptions(maxAgeSeconds = 60 * 60 * 24 * 7) {
  return {
    path: "/",
    sameSite: "lax" as const,
    maxAge: maxAgeSeconds,
    secure:
      typeof window !== "undefined" && window.location.protocol === "https:",
  };
}

export function getCookieValue(name: string): string | null {
  if (typeof document === "undefined") return null;
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${escapedName}=([^;]*)`)
  );
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

export function parseAuthUserCookie(
  raw: unknown
): Record<string, unknown> | null {
  if (!raw) return null;
  if (typeof raw === "object" && !Array.isArray(raw)) {
    return raw as Record<string, unknown>;
  }
  if (typeof raw === "string") {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      return null;
    }
  }
  return null;
}

export function extractAuthSession(
  response: unknown,
  fallbackEmail?: string
): ParsedAuthCookies {
  const root =
    response && typeof response === "object" && !Array.isArray(response)
      ? (response as Record<string, unknown>)
      : {};

  // Support flat ({ accessToken }), wrapped ({ data: { accessToken } }), and nested tokens ({ tokens: { accessToken } })
  const dataObj =
    root.data && typeof root.data === "object" && !Array.isArray(root.data)
      ? (root.data as Record<string, unknown>)
      : root;

  const tokensObj =
    dataObj.tokens &&
    typeof dataObj.tokens === "object" &&
    !Array.isArray(dataObj.tokens)
      ? (dataObj.tokens as Record<string, unknown>)
      : null;

  const accessToken =
    typeof dataObj.accessToken === "string"
      ? dataObj.accessToken
      : typeof dataObj.access_token === "string"
        ? dataObj.access_token
        : typeof dataObj.token === "string"
          ? dataObj.token
          : typeof dataObj.jwt === "string"
            ? dataObj.jwt
            : tokensObj && typeof tokensObj.accessToken === "string"
              ? tokensObj.accessToken
              : tokensObj && typeof tokensObj.access_token === "string"
                ? tokensObj.access_token
                : null;

  const refreshToken =
    typeof dataObj.refreshToken === "string"
      ? dataObj.refreshToken
      : typeof dataObj.refresh_token === "string"
        ? dataObj.refresh_token
        : tokensObj && typeof tokensObj.refreshToken === "string"
          ? tokensObj.refreshToken
          : tokensObj && typeof tokensObj.refresh_token === "string"
            ? tokensObj.refresh_token
            : null;

  const userObj =
    dataObj.user && typeof dataObj.user === "object" && !Array.isArray(dataObj.user)
      ? (dataObj.user as Record<string, unknown>)
      : null;

  const email =
    (userObj && typeof userObj.email === "string" ? userObj.email : null) ??
    (typeof dataObj.email === "string" ? dataObj.email : null) ??
    fallbackEmail ??
    null;

  // Preserve extra user/session metadata without duplicating raw tokens inside the user cookie
  let user: Record<string, unknown> | null = userObj ? { ...userObj } : null;
  if (!user) {
    const rest: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(dataObj)) {
      if (
        key !== "accessToken" &&
        key !== "access_token" &&
        key !== "refreshToken" &&
        key !== "refresh_token" &&
        key !== "token" &&
        key !== "jwt" &&
        key !== "tokens"
      ) {
        rest[key] = value;
      }
    }
    user = Object.keys(rest).length > 0 ? rest : null;
  }

  return {
    accessToken,
    refreshToken,
    email,
    user,
  };
}
