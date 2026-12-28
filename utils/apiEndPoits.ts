/**
 * LieArk Backend API (v1.0) endpoints fetched from http://localhost:3001/api/docs-json
 * Base URL configured in .env: NEXT_PUBLIC_BACKEND_URL="http://localhost:3001/api/"
 *
 * Use buildApiUrl(API_ENDPOINTS.hotels.create) to construct the full URL
 * without duplicating the "/api" segment.
 */

export function buildApiUrl(endpoint: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL?.trim().replace(
    /\/+$/,
    ""
  );

  if (!baseUrl) {
    throw new Error(
      "NEXT_PUBLIC_BACKEND_URL is not configured in your .env file."
    );
  }

  const normalizedEndpoint = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;

  if (baseUrl.endsWith("/api") && normalizedEndpoint.startsWith("/api/")) {
    return `${baseUrl}${normalizedEndpoint.slice(4)}`;
  }

  return `${baseUrl}${normalizedEndpoint}`;
}

export const API_ENDPOINTS = {
  auth: {
    /** POST — Register a hotel user account (SignupDto) */
    signup: "/api/v1/auth/signup",
    /** POST — Verify email & password and issue access + refresh tokens (LoginDto) */
    login: "/api/v1/auth/login",
    /** POST — Rotate refresh token and issue a new access token (RefreshTokenDto) */
    refresh: "/api/v1/auth/refresh",
    /** POST — Revoke stored refresh token for the signed-in user (Bearer) */
    logout: "/api/v1/auth/logout",
    /** GET — Get the currently authenticated hotel user profile (Bearer) */
    me: "/api/v1/auth/me",
    /** GET — List registered hotel user accounts (Bearer) */
    users: "/api/v1/auth/users",
  },
  health: {
    /** GET — Check API and PostgreSQL database connectivity */
    check: "/api/v1/health",
  },
  hotels: {
    /** POST — Create a new hotel (CreateHotelDto) */
    create: "/api/v1/hotels",
    /** GET — List hotels with optional search, filters, and pagination */
    list: "/api/v1/hotels",
    /** GET — Get a single hotel by ID */
    byId: (id: string) => `/api/v1/hotels/${encodeURIComponent(id)}`,
    /** PATCH — Update hotel details (UpdateHotelDto) */
    update: (id: string) => `/api/v1/hotels/${encodeURIComponent(id)}`,
    /** DELETE — Delete a hotel (only if it has no bookings) */
    remove: (id: string) => `/api/v1/hotels/${encodeURIComponent(id)}`,
    /** GET — Check room availability and price estimate for date range */
    availability: (id: string) =>
      `/api/v1/hotels/${encodeURIComponent(id)}/availability`,
  },
  guests: {
    /** POST — Register a new guest (CreateGuestDto) */
    create: "/api/v1/guests",
    /** GET — List guests with optional search and pagination */
    list: "/api/v1/guests",
    /** GET — Get a single guest by ID */
    byId: (id: string) => `/api/v1/guests/${encodeURIComponent(id)}`,
    /** PATCH — Update guest details (UpdateGuestDto) */
    update: (id: string) => `/api/v1/guests/${encodeURIComponent(id)}`,
    /** DELETE — Delete a guest (only if they have no bookings) */
    remove: (id: string) => `/api/v1/guests/${encodeURIComponent(id)}`,
    /** GET — Get all bookings for a guest */
    bookings: (id: string) => `/api/v1/guests/${encodeURIComponent(id)}/bookings`,
  },
  bookings: {
    /** POST — Create a booking (CreateBookingDto) */
    create: "/api/v1/bookings",
    /** GET — List bookings with optional filters and pagination */
    list: "/api/v1/bookings",
    /** GET — Get booking, hotel, guest, and revenue summary metrics */
    stats: "/api/v1/bookings/stats",
    /** GET — Look up a booking by its confirmation reference code */
    byReference: (reference: string) =>
      `/api/v1/bookings/reference/${encodeURIComponent(reference)}`,
    /** GET — Get a single booking by ID */
    byId: (id: string) => `/api/v1/bookings/${encodeURIComponent(id)}`,
    /** PATCH — Update a booking (UpdateBookingDto) */
    update: (id: string) => `/api/v1/bookings/${encodeURIComponent(id)}`,
    /** DELETE — Permanently delete a booking */
    remove: (id: string) => `/api/v1/bookings/${encodeURIComponent(id)}`,
    /** PATCH — Transition booking status and optionally update payment status (UpdateBookingStatusDto) */
    updateStatus: (id: string) =>
      `/api/v1/bookings/${encodeURIComponent(id)}/status`,
    /** PATCH — Cancel an existing booking */
    cancel: (id: string) => `/api/v1/bookings/${encodeURIComponent(id)}/cancel`,
  },
  blogs: {
    /** GET — List all ACTIVE and APPROVED blogs (public, no token required) */
    public: "/api/v1/blogs/public",
    /** POST — Create a blog post as the logged-in hotel (Bearer, CreateBlogDto) */
    create: "/api/v1/blogs",
    /** GET — List blogs for the authenticated user / hotel (Bearer) */
    list: "/api/v1/blogs",
    /** GET — List blogs posted by the logged-in hotel (Bearer) */
    my: "/api/v1/blogs/my",
    /** GET — Get a single blog post by ID */
    byId: (id: string) => `/api/v1/blogs/${encodeURIComponent(id)}`,
    /** PATCH — Update a blog post (Bearer, UpdateBlogDto) */
    update: (id: string) => `/api/v1/blogs/${encodeURIComponent(id)}`,
    /** DELETE — Delete a blog post (Bearer) */
    remove: (id: string) => `/api/v1/blogs/${encodeURIComponent(id)}`,
    /** PATCH — Update blog status: APPROVED, ACTIVE, SUSPEND (Bearer) */
    updateStatus: (id: string) =>
      `/api/v1/blogs/${encodeURIComponent(id)}/status`,
  },
} as const;

export default API_ENDPOINTS;
