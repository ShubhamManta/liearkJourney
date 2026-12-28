import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { API_ENDPOINTS, buildApiUrl } from "../../../utils/apiEndPoits";
import {
  AUTH_COOKIE_NAMES,
  extractAuthSession,
  getCookieValue,
  parseAuthUserCookie,
} from "../../../utils/authCookies";

export interface PlaceLocation {
  city: string;
  district: string;
  state: string;
  country: string;
  address: string;
}

export interface BlogDetails {
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
}

export interface PlaceBlog {
  id: number;
  name: string;
  slug: string;
  place: string;
  location: PlaceLocation;
  propertyType: string;
  category: string;
  description: string;
  highlights: string[];
  amenities: string[];
  blog: BlogDetails;
  website: string | null;
  image: string;
}

export type AsyncStatus = "idle" | "pending" | "fulfilled" | "rejected";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  email: string | null;
  accessToken: string | null;
  refreshToken: string | null;
  user: Record<string, unknown> | null;
  status: AsyncStatus;
  loading: boolean;
  error: string | null;
}

export interface SignupPayload {
  email: string;
  password: string;
  name: string;
  description: string;
  address: string;
  city: string;
  country: string;
  starRating: number;
  pricePerNight: number;
  totalRooms: number;
  amenities: string[];
  imageUrl: string;
  isActive: boolean;
}

export interface SignupState {
  status: AsyncStatus;
  loading: boolean;
  error: string | null;
  data: unknown | null;
}

export type BlogPostStatus = "APPROVED" | "ACTIVE" | "SUSPEND";

export interface CreateBlogPayload {
  hotelId?: string;
  category: string;
  badgeLabel?: string;
  title: string;
  coverImageUrl?: string;
  publishedBy?: string;
  excerpt?: string;
  content: string;
  highlights?: string[];
  tags?: string[];
  propertyName?: string;
  location?: string;
  address?: string;
  amenities?: string[];
  bookingUrl?: string;
  status?: BlogPostStatus;
}

export interface CreateBlogState {
  status: AsyncStatus;
  loading: boolean;
  error: string | null;
  data: unknown | null;
}

export interface UpdateBlogPayload {
  id: string;
  category: string;
  badgeLabel?: string;
  title: string;
  coverImageUrl?: string;
  publishedBy?: string;
  excerpt?: string;
  content: string;
  highlights?: string[];
  tags?: string[];
  propertyName?: string;
  location?: string;
  address?: string;
  amenities?: string[];
  bookingUrl?: string;
  status?: BlogPostStatus | string;
}

export interface UpdateBlogState {
  status: AsyncStatus;
  loading: boolean;
  error: string | null;
  data: unknown | null;
}

export interface UpdateBlogStatusPayload {
  id: string;
  status: BlogPostStatus;
}

export interface UpdateBlogStatusState {
  status: AsyncStatus;
  loading: boolean;
  updatingId: string | null;
  error: string | null;
  data: unknown | null;
}

export interface ApiBlogPost {
  id: string;
  hotelId?: string | null;
  category?: string;
  badgeLabel?: string | null;
  title?: string;
  coverImageUrl?: string | null;
  publishedBy?: string | null;
  excerpt?: string | null;
  content?: string;
  highlights?: string[];
  tags?: string[];
  propertyName?: string | null;
  location?: string | null;
  address?: string | null;
  amenities?: string[];
  bookingUrl?: string | null;
  status?: BlogPostStatus | string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiBlogsState {
  items: ApiBlogPost[];
  status: AsyncStatus;
  loading: boolean;
  error: string | null;
}

export interface BlogsState {
  places: PlaceBlog[];
  status: AsyncStatus;
  loading: boolean;
  error: string | null;
  selectedPlace: PlaceBlog | null;
  activeFilter: string;
  searchQuery: string;
  auth: AuthState;
  signup: SignupState;
  createBlog: CreateBlogState;
  updateBlog: UpdateBlogState;
  updateBlogStatus: UpdateBlogStatusState;
  apiBlogs: ApiBlogsState;
}

export const INITIAL_PLACES_DATA: PlaceBlog[] = [
  {
    id: 1,
    name: "Span Resort & Spa",
    slug: "span-resort-and-spa-manali",
    place: "Manali",
    location: {
      city: "Manali",
      district: "Kullu",
      state: "Himachal Pradesh",
      country: "India",
      address:
        "14 Mile, Badagran Bihal, PO Katrain, Manali, Himachal Pradesh 175129",
    },
    propertyType: "Resort",
    category: "Luxury Riverside Resort",
    description:
      "A luxury riverside resort surrounded by walnut orchards, pine forests and beautiful Himalayan mountain scenery.",
    highlights: [
      "Riverside accommodation",
      "Mountain views",
      "Nature walks",
      "Luxury hospitality",
    ],
    amenities: ["Free WiFi", "Restaurant", "Spa", "Parking", "Room service"],
    blog: {
      title: "Experience Luxury and Nature at Span Resort Manali",
      excerpt:
        "Discover a peaceful Himalayan escape surrounded by forests, mountains and the beautiful Beas River.",
      content:
        "Explore the beauty of Manali while enjoying a relaxing stay at Span Resort & Spa. Experience riverside views, natural surroundings and memorable hospitality.",
      tags: ["Manali", "Luxury Resorts", "Himalayas", "Nature Retreat"],
    },
    website: "https://www.spanresorts.com",
    image: "/blogs/blogOne.webp",
  },
  {
    id: 2,
    name: "Taj Theog Resort & Spa",
    slug: "taj-theog-resort-shimla",
    place: "Theog",
    location: {
      city: "Theog",
      district: "Shimla",
      state: "Himachal Pradesh",
      country: "India",
      address: "Theog, Shimla, Himachal Pradesh 171201",
    },
    propertyType: "Resort",
    category: "Luxury Mountain Resort",
    description:
      "A premium mountain resort offering a relaxing Himalayan experience with forest surroundings, panoramic mountain scenery and wellness facilities.",
    highlights: [
      "Himalayan mountain views",
      "Luxury accommodation",
      "Wellness experiences",
      "Mountain-inspired dining",
    ],
    amenities: [
      "Spa",
      "Restaurant",
      "Swimming pool",
      "WiFi",
      "Room service",
    ],
    blog: {
      title: "A Luxurious Himalayan Escape at Taj Theog",
      excerpt:
        "Enjoy the peaceful beauty of the mountains with premium hospitality and breathtaking landscapes.",
      content:
        "Theog offers a refreshing escape from busy city life. Experience the beauty of Himachal Pradesh with luxury accommodation, scenic surroundings and relaxing wellness experiences.",
      tags: ["Shimla", "Theog", "Luxury Stay", "Mountain Resort"],
    },
    website: "https://www.tajhotels.com",
    image: "/blogs/blogthree.jpeg",
  },
  {
    id: 3,
    name: "Blue Poppy Resort",
    slug: "blue-poppy-resort-auli",
    place: "Auli",
    location: {
      city: "Auli",
      district: "Chamoli",
      state: "Uttarakhand",
      country: "India",
      address: "Auli Road, Near GMVN, Auli, Uttarakhand 246443",
    },
    propertyType: "Resort",
    category: "Boutique Mountain Resort",
    description:
      "A cozy mountain resort featuring cottage-style accommodation and scenic Himalayan surroundings, particularly attractive during the winter season.",
    highlights: [
      "Wooden cottage accommodation",
      "Snowfall experiences",
      "Mountain views",
      "Skiing access",
    ],
    amenities: [
      "Restaurant",
      "Room heaters",
      "Hot water",
      "Attached bathrooms",
      "Room service",
    ],
    blog: {
      title: "Discover the Snowy Beauty of Auli at Blue Poppy Resort",
      excerpt:
        "Experience the magic of snowfall, mountain landscapes and cozy cottage stays in Auli.",
      content:
        "Auli is one of India's beautiful winter destinations. Blue Poppy Resort provides a cozy base for travelers looking to explore snowy landscapes, mountain views and winter adventures.",
      tags: ["Auli", "Snowfall", "Skiing", "Uttarakhand"],
    },
    website: null,
    image: "/blogs/blogtwo.webp",
  },
  {
    id: 4,
    name: "Sterling Mussoorie",
    slug: "sterling-mussoorie",
    place: "Mussoorie",
    location: {
      city: "Mussoorie",
      district: "Dehradun",
      state: "Uttarakhand",
      country: "India",
      address:
        "Radha Bhawan Estate, Circular Road, Sher Garhi, Mussoorie, Uttarakhand 248179",
    },
    propertyType: "Resort",
    category: "Hillside Resort",
    description:
      "A hillside resort offering beautiful views of the Doon Valley, comfortable accommodation and a relaxing mountain holiday experience.",
    highlights: [
      "Doon Valley views",
      "Hillside accommodation",
      "Family holidays",
      "Mountain activities",
    ],
    amenities: ["Restaurant", "Spa", "WiFi", "Parking", "Indoor activities"],
    blog: {
      title: "Explore the Queen of Hills with Sterling Mussoorie",
      excerpt:
        "Experience the charm of Mussoorie with scenic valley views and a relaxing mountain stay.",
      content:
        "Mussoorie is famous for its beautiful mountain scenery, pleasant weather and colonial charm. Enjoy a memorable holiday while discovering its natural beauty and local attractions.",
      tags: ["Mussoorie", "Hill Stations", "Family Travel", "Uttarakhand"],
    },
    website: "https://www.sterlingholidays.com",
    image: "/blogs/blogfour.webp",
  },
  {
    id: 5,
    name: "Welcomhotel by ITC Hotels Hamsa",
    slug: "welcomhotel-hamsa-manali",
    place: "Manali",
    location: {
      city: "Manali",
      district: "Kullu",
      state: "Himachal Pradesh",
      country: "India",
      address: "Manali, Himachal Pradesh, India",
    },
    propertyType: "Hotel",
    category: "Luxury Mountain Hotel",
    description:
      "A luxury mountain getaway surrounded by apple orchards, offering comfortable accommodation and access to the natural beauty of the Greater Himalayas.",
    highlights: [
      "Mountain surroundings",
      "Apple orchards",
      "Luxury accommodation",
      "Adventure activities",
    ],
    amenities: [
      "Restaurant",
      "WiFi",
      "Central heating",
      "Room service",
      "Parking",
    ],
    blog: {
      title: "Experience the Greater Himalayas at Welcomhotel Hamsa",
      excerpt:
        "Discover a luxurious mountain escape surrounded by apple orchards and spectacular Himalayan scenery.",
      content:
        "Manali is a destination where adventure meets relaxation. Enjoy a memorable mountain holiday with beautiful surroundings, comfortable accommodation and opportunities to explore the Greater Himalayas.",
      tags: ["Manali", "Luxury Hotels", "Himalayan Travel", "Adventure"],
    },
    website: "https://www.itchotels.com",
    image: "/blogs/blogOne.webp",
  },
];

const initialState: BlogsState = {
  places: INITIAL_PLACES_DATA,
  status: "idle",
  loading: false,
  error: null,
  selectedPlace: null,
  activeFilter: "All",
  searchQuery: "",
  auth: {
    isAuthenticated: false,
    email: null,
    accessToken: null,
    refreshToken: null,
    user: null,
    status: "idle",
    loading: false,
    error: null,
  },
  signup: {
    status: "idle",
    loading: false,
    error: null,
    data: null,
  },
  createBlog: {
    status: "idle",
    loading: false,
    error: null,
    data: null,
  },
  updateBlog: {
    status: "idle",
    loading: false,
    error: null,
    data: null,
  },
  updateBlogStatus: {
    status: "idle",
    loading: false,
    updatingId: null,
    error: null,
    data: null,
  },
  apiBlogs: {
    items: [],
    status: "idle",
    loading: false,
    error: null,
  },
};

const FALLBACK_BLOG_IMAGES = [
  "/blogs/blogOne.webp",
  "/blogs/blogtwo.webp",
  "/blogs/blogthree.jpeg",
  "/blogs/blogfour.webp",
];

/**
 * Convert an ApiBlogPost returned by the backend into the PlaceBlog shape
 * used by HeroFeature, BlogGrid, and BlogReaderModal.
 */
export function mapApiBlogToPlaceBlog(
  blog: ApiBlogPost,
  index: number
): PlaceBlog {
  const locationText = blog.location?.trim() || "India";
  const [cityPart, ...districtParts] = locationText.split(",");
  const city = cityPart?.trim() || locationText;
  const district = districtParts.join(",").trim();
  const propertyName =
    blog.propertyName?.trim() || blog.publishedBy?.trim() || "Partner Property";
  const categoryRaw = blog.category?.trim() || "HOTEL";
  const propertyType =
    categoryRaw.charAt(0).toUpperCase() + categoryRaw.slice(1).toLowerCase();
  const rawImage = blog.coverImageUrl?.trim() || "";
  const image =
    rawImage && (/^https?:\/\//i.test(rawImage) || rawImage.startsWith("/"))
      ? rawImage
      : FALLBACK_BLOG_IMAGES[index % FALLBACK_BLOG_IMAGES.length];
  const tags = (blog.tags ?? []).map((t) => t.replace(/^#+/, "")).filter(Boolean);

  return {
    id: index + 1,
    name: propertyName,
    slug: blog.id || `blog-${index + 1}`,
    place: city,
    location: {
      city,
      district,
      state: "",
      country: "",
      address: blog.address?.trim() || locationText,
    },
    propertyType,
    category: blog.badgeLabel?.trim() || propertyType,
    description: blog.excerpt?.trim() || "",
    highlights: blog.highlights ?? [],
    amenities: blog.amenities ?? [],
    blog: {
      title: blog.title?.trim() || "Untitled Story",
      excerpt: blog.excerpt?.trim() || "",
      content: blog.content?.trim() || "",
      tags,
    },
    website: blog.bookingUrl?.trim() || null,
    image,
  };
}

export interface FetchPublicBlogsParams {
  category?: string;
  page?: number;
  limit?: number;
  tag?: string;
  search?: string;
  simulateError?: boolean;
}

/**
 * Async thunk to fetch public ACTIVE and APPROVED hotel blog stories
 * from GET /api/v1/blogs/public (no token required) with optional filters.
 * Tracks pending -> fulfilled | rejected lifecycle states via extraReducers.
 */
export const fetchBlogs = createAsyncThunk<
  PlaceBlog[],
  FetchPublicBlogsParams | void,
  { rejectValue: string }
>("blogs/fetchBlogs", async (options, { rejectWithValue }) => {
  try {
    if (options?.simulateError) {
      throw new Error(
        "Unable to load hotel stories right now. Please try again."
      );
    }

    const params = new URLSearchParams();
    if (options?.category?.trim()) {
      params.set("category", options.category.trim().toUpperCase());
    }
    if (options?.tag?.trim()) {
      params.set("tag", options.tag.trim());
    }
    if (options?.search?.trim()) {
      params.set("search", options.search.trim());
    }
    params.set("page", String(options?.page ?? 1));
    params.set("limit", String(options?.limit ?? 20));

    const baseUrl = buildApiUrl(API_ENDPOINTS.blogs.public);
    const url = `${baseUrl}?${params.toString()}`;

    const response = await fetch(url, {
      method: "GET",
    });

    const contentType = response.headers.get("content-type") ?? "";
    let data: unknown = null;

    if (contentType.includes("application/json")) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : null;
    }

    if (!response.ok) {
      return rejectWithValue(
        extractApiErrorMessage(data, response.status, "Fetch blogs")
      );
    }

    const apiItems = extractBlogsArray(data);
    return apiItems.map((blog, index) => mapApiBlogToPlaceBlog(blog, index));
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Something went wrong while fetching hotel blogs.";
    return rejectWithValue(message);
  }
});

function extractApiErrorMessage(
  data: unknown,
  status: number,
  fallbackLabel: string
): string {
  if (typeof data === "object" && data !== null) {
    if ("message" in data) {
      if (Array.isArray(data.message)) {
        const joined = data.message
          .filter((item): item is string => typeof item === "string")
          .join(", ");
        if (joined) return joined;
      } else if (typeof data.message === "string" && data.message.trim()) {
        return data.message;
      }
    }
    if ("error" in data && typeof data.error === "string" && data.error.trim()) {
      return data.error;
    }
  }
  return `${fallbackLabel} failed with status ${status}.`;
}

function extractBlogsArray(payload: unknown): ApiBlogPost[] {
  if (Array.isArray(payload)) {
    return payload as ApiBlogPost[];
  }
  if (typeof payload === "object" && payload !== null) {
    const obj = payload as Record<string, unknown>;
    if (Array.isArray(obj.data)) return obj.data as ApiBlogPost[];
    if (Array.isArray(obj.items)) return obj.items as ApiBlogPost[];
    if (Array.isArray(obj.blogs)) return obj.blogs as ApiBlogPost[];
    if (typeof obj.data === "object" && obj.data !== null) {
      const inner = obj.data as Record<string, unknown>;
      if (Array.isArray(inner.items)) return inner.items as ApiBlogPost[];
      if (Array.isArray(inner.blogs)) return inner.blogs as ApiBlogPost[];
      if (Array.isArray(inner.data)) return inner.data as ApiBlogPost[];
    }
  }
  return [];
}

/**
 * Async thunk to authenticate a user via NEXT_PUBLIC_BACKEND_URL (POST /api/v1/auth/login).
 */
export const loginUser = createAsyncThunk<
  unknown,
  LoginPayload,
  { rejectValue: string }
>("blogs/loginUser", async (payload, { rejectWithValue }) => {
  try {
    const url = buildApiUrl(API_ENDPOINTS.auth.login);
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const contentType = response.headers.get("content-type") ?? "";
    let data: unknown = null;

    if (contentType.includes("application/json")) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : null;
    }

    if (!response.ok) {
      return rejectWithValue(
        extractApiErrorMessage(data, response.status, "Login")
      );
    }

    return data;
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Something went wrong while signing in.";
    return rejectWithValue(message);
  }
});

/**
 * Async thunk to create a hotel via NEXT_PUBLIC_BACKEND_URL (POST /api/v1/hotels).
 */
export const submitSignup = createAsyncThunk<
  unknown,
  SignupPayload,
  { rejectValue: string }
>("blogs/submitSignup", async (payload, { rejectWithValue }) => {
  try {
    const url = buildApiUrl(API_ENDPOINTS.hotels.create);
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const contentType = response.headers.get("content-type") ?? "";
    let data: unknown = null;

    if (contentType.includes("application/json")) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : null;
    }

    if (!response.ok) {
      return rejectWithValue(
        extractApiErrorMessage(data, response.status, "Signup")
      );
    }

    return data;
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Something went wrong while submitting the signup form.";
    return rejectWithValue(message);
  }
});

/**
 * Async thunk to fetch blogs from GET /api/v1/blogs with the Bearer access token from cookies.
 */
export const fetchApiBlogs = createAsyncThunk<
  ApiBlogPost[],
  { accessToken?: string; status?: string; search?: string } | void,
  { rejectValue: string }
>("blogs/fetchApiBlogs", async (options, { rejectWithValue }) => {
  try {
    const token =
      options?.accessToken?.trim() ||
      getCookieValue(AUTH_COOKIE_NAMES.accessToken)?.trim() ||
      null;

    if (!token) {
      return rejectWithValue(
        "Access token missing. Please sign in to view blogs."
      );
    }

    const params = new URLSearchParams();
    if (options?.status) params.set("status", options.status);
    if (options?.search) params.set("search", options.search);

    const baseUrl = buildApiUrl(API_ENDPOINTS.blogs.list);
    const url = params.toString() ? `${baseUrl}?${params.toString()}` : baseUrl;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const contentType = response.headers.get("content-type") ?? "";
    let data: unknown = null;

    if (contentType.includes("application/json")) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : null;
    }

    if (!response.ok) {
      return rejectWithValue(
        extractApiErrorMessage(data, response.status, "Fetch blogs")
      );
    }

    return extractBlogsArray(data);
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Something went wrong while fetching blogs.";
    return rejectWithValue(message);
  }
});

/**
 * Async thunk to create a blog post via NEXT_PUBLIC_BACKEND_URL (POST /api/v1/blogs)
 * with the Bearer access token and hotelId auto-fetched from cookies.
 */
export const createBlog = createAsyncThunk<
  unknown,
  CreateBlogPayload & { accessToken?: string },
  { rejectValue: string }
>("blogs/createBlog", async (input, { rejectWithValue }) => {
  try {
    const { accessToken: providedToken, ...payload } = input;
    const token =
      providedToken?.trim() ||
      getCookieValue(AUTH_COOKIE_NAMES.accessToken)?.trim() ||
      null;

    if (!token) {
      return rejectWithValue(
        "Access token missing. Please sign in to publish a blog."
      );
    }

    const cookieUser = parseAuthUserCookie(
      getCookieValue(AUTH_COOKIE_NAMES.user)
    );
    const cookieHotelId =
      cookieUser && typeof cookieUser.hotelId === "string"
        ? cookieUser.hotelId
        : cookieUser && typeof cookieUser.hotel_id === "string"
          ? cookieUser.hotel_id
          : cookieUser &&
              cookieUser.hotel &&
              typeof cookieUser.hotel === "object" &&
              !Array.isArray(cookieUser.hotel) &&
              typeof (cookieUser.hotel as Record<string, unknown>).id === "string"
            ? ((cookieUser.hotel as Record<string, unknown>).id as string)
            : undefined;

    const finalPayload: CreateBlogPayload = {
      ...payload,
      ...(payload.hotelId || cookieHotelId
        ? { hotelId: payload.hotelId || cookieHotelId }
        : {}),
    };

    const url = buildApiUrl(API_ENDPOINTS.blogs.create);
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(finalPayload),
    });

    const contentType = response.headers.get("content-type") ?? "";
    let data: unknown = null;

    if (contentType.includes("application/json")) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : null;
    }

    if (!response.ok) {
      return rejectWithValue(
        extractApiErrorMessage(data, response.status, "Create blog")
      );
    }

    return data;
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Something went wrong while creating the blog post.";
    return rejectWithValue(message);
  }
});

/**
 * Async thunk to update an existing blog post via PATCH /api/v1/blogs/{id}
 * with the Bearer access token from cookies.
 */
export const updateBlog = createAsyncThunk<
  unknown,
  UpdateBlogPayload & { accessToken?: string },
  { rejectValue: string }
>("blogs/updateBlog", async (input, { rejectWithValue }) => {
  try {
    const { id, accessToken: providedToken, ...payload } = input;
    const trimmedId = id.trim();

    if (!trimmedId) {
      return rejectWithValue("Blog ID is missing. Cannot update this blog.");
    }

    const token =
      providedToken?.trim() ||
      getCookieValue(AUTH_COOKIE_NAMES.accessToken)?.trim() ||
      null;

    if (!token) {
      return rejectWithValue(
        "Access token missing. Please sign in to update a blog."
      );
    }

    const url = buildApiUrl(API_ENDPOINTS.blogs.update(trimmedId));
    const response = await fetch(url, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const contentType = response.headers.get("content-type") ?? "";
    let data: unknown = null;

    if (contentType.includes("application/json")) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : null;
    }

    if (!response.ok) {
      return rejectWithValue(
        extractApiErrorMessage(data, response.status, "Update blog")
      );
    }

    return data;
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Something went wrong while updating the blog post.";
    return rejectWithValue(message);
  }
});

/**
 * Async thunk to update a blog post's status via PATCH /api/v1/blogs/{id}/status
 * with the Bearer access token from cookies. Allowed statuses: APPROVED, ACTIVE, SUSPEND.
 */
export const updateBlogStatus = createAsyncThunk<
  { id: string; status: BlogPostStatus; data: unknown },
  UpdateBlogStatusPayload & { accessToken?: string },
  { rejectValue: string }
>("blogs/updateBlogStatus", async (input, { rejectWithValue }) => {
  try {
    const { id, status, accessToken: providedToken } = input;
    const trimmedId = id.trim();

    if (!trimmedId) {
      return rejectWithValue(
        "Blog ID is missing. Cannot update this blog status."
      );
    }

    const token =
      providedToken?.trim() ||
      getCookieValue(AUTH_COOKIE_NAMES.accessToken)?.trim() ||
      null;

    if (!token) {
      return rejectWithValue(
        "Access token missing. Please sign in to update blog status."
      );
    }

    const url = buildApiUrl(API_ENDPOINTS.blogs.updateStatus(trimmedId));
    const response = await fetch(url, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });

    const contentType = response.headers.get("content-type") ?? "";
    let data: unknown = null;

    if (contentType.includes("application/json")) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : null;
    }

    if (!response.ok) {
      return rejectWithValue(
        extractApiErrorMessage(data, response.status, "Update blog status")
      );
    }

    return { id: trimmedId, status, data };
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Something went wrong while updating blog status.";
    return rejectWithValue(message);
  }
});

const myFunctionSlice = createSlice({
  name: "blogs",
  initialState,
  reducers: {
    selectPlace: (state, action: PayloadAction<PlaceBlog | null>) => {
      state.selectedPlace = action.payload;
    },
    clearSelectedPlace: (state) => {
      state.selectedPlace = null;
    },
    setActiveFilter: (state, action: PayloadAction<string>) => {
      state.activeFilter = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    hydrateAuth: (
      state,
      action: PayloadAction<{
        accessToken: string | null;
        refreshToken: string | null;
        email: string | null;
        user: Record<string, unknown> | null;
      }>
    ) => {
      const { accessToken, refreshToken, email, user } = action.payload;
      state.auth.accessToken = accessToken;
      state.auth.refreshToken = refreshToken;
      state.auth.email = email;
      state.auth.user = user;
      state.auth.isAuthenticated = Boolean(accessToken);
    },
    logoutUser: (state) => {
      state.auth.isAuthenticated = false;
      state.auth.email = null;
      state.auth.accessToken = null;
      state.auth.refreshToken = null;
      state.auth.user = null;
      state.auth.status = "idle";
      state.auth.loading = false;
      state.auth.error = null;
    },
    resetSignupState: (state) => {
      state.signup.status = "idle";
      state.signup.loading = false;
      state.signup.error = null;
      state.signup.data = null;
    },
    resetCreateBlogState: (state) => {
      state.createBlog.status = "idle";
      state.createBlog.loading = false;
      state.createBlog.error = null;
      state.createBlog.data = null;
    },
    resetUpdateBlogState: (state) => {
      state.updateBlog.status = "idle";
      state.updateBlog.loading = false;
      state.updateBlog.error = null;
      state.updateBlog.data = null;
    },
    resetUpdateBlogStatusState: (state) => {
      state.updateBlogStatus.status = "idle";
      state.updateBlogStatus.loading = false;
      state.updateBlogStatus.updatingId = null;
      state.updateBlogStatus.error = null;
      state.updateBlogStatus.data = null;
    },
    addPlaceBlog: (
      state,
      action: PayloadAction<Omit<PlaceBlog, "id" | "slug">>
    ) => {
      const nextId =
        state.places.reduce((max, item) => Math.max(max, item.id), 0) + 1;
      const baseSlug = `${action.payload.name} ${action.payload.place}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
      const newBlog: PlaceBlog = {
        ...action.payload,
        id: nextId,
        slug: baseSlug ? `${baseSlug}-${nextId}` : `story-${nextId}`,
      };
      state.places.unshift(newBlog);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBlogs.pending, (state) => {
        state.status = "pending";
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchBlogs.fulfilled,
        (state, action: PayloadAction<PlaceBlog[]>) => {
          state.status = "fulfilled";
          state.loading = false;
          state.places = action.payload;
          state.error = null;
        }
      )
      .addCase(fetchBlogs.rejected, (state, action) => {
        state.status = "rejected";
        state.loading = false;
        state.error =
          action.payload ??
          action.error.message ??
          "Failed to load hotel blogs.";
      })
      .addCase(loginUser.pending, (state) => {
        state.auth.status = "pending";
        state.auth.loading = true;
        state.auth.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        const session = extractAuthSession(
          action.payload,
          action.meta.arg.email
        );
        state.auth.status = "fulfilled";
        state.auth.loading = false;
        state.auth.error = null;
        state.auth.accessToken = session.accessToken;
        state.auth.refreshToken = session.refreshToken;
        state.auth.email = session.email;
        state.auth.user = session.user;
        state.auth.isAuthenticated = Boolean(session.accessToken);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.auth.status = "rejected";
        state.auth.loading = false;
        state.auth.isAuthenticated = false;
        state.auth.error =
          action.payload ?? action.error.message ?? "Failed to sign in.";
      })
      .addCase(submitSignup.pending, (state) => {
        state.signup.status = "pending";
        state.signup.loading = true;
        state.signup.error = null;
        state.signup.data = null;
      })
      .addCase(submitSignup.fulfilled, (state, action) => {
        state.signup.status = "fulfilled";
        state.signup.loading = false;
        state.signup.data = action.payload;
        state.signup.error = null;
      })
      .addCase(submitSignup.rejected, (state, action) => {
        state.signup.status = "rejected";
        state.signup.loading = false;
        state.signup.error =
          action.payload ??
          action.error.message ??
          "Failed to submit signup form.";
      })
      .addCase(createBlog.pending, (state) => {
        state.createBlog.status = "pending";
        state.createBlog.loading = true;
        state.createBlog.error = null;
        state.createBlog.data = null;
      })
      .addCase(createBlog.fulfilled, (state, action) => {
        state.createBlog.status = "fulfilled";
        state.createBlog.loading = false;
        state.createBlog.data = action.payload;
        state.createBlog.error = null;
      })
      .addCase(createBlog.rejected, (state, action) => {
        state.createBlog.status = "rejected";
        state.createBlog.loading = false;
        state.createBlog.error =
          action.payload ??
          action.error.message ??
          "Failed to create blog post.";
      })
      .addCase(updateBlog.pending, (state) => {
        state.updateBlog.status = "pending";
        state.updateBlog.loading = true;
        state.updateBlog.error = null;
        state.updateBlog.data = null;
      })
      .addCase(updateBlog.fulfilled, (state, action) => {
        state.updateBlog.status = "fulfilled";
        state.updateBlog.loading = false;
        state.updateBlog.data = action.payload;
        state.updateBlog.error = null;
      })
      .addCase(updateBlog.rejected, (state, action) => {
        state.updateBlog.status = "rejected";
        state.updateBlog.loading = false;
        state.updateBlog.error =
          action.payload ??
          action.error.message ??
          "Failed to update blog post.";
      })
      .addCase(updateBlogStatus.pending, (state, action) => {
        state.updateBlogStatus.status = "pending";
        state.updateBlogStatus.loading = true;
        state.updateBlogStatus.updatingId = action.meta.arg.id;
        state.updateBlogStatus.error = null;
        state.updateBlogStatus.data = null;
      })
      .addCase(updateBlogStatus.fulfilled, (state, action) => {
        state.updateBlogStatus.status = "fulfilled";
        state.updateBlogStatus.loading = false;
        state.updateBlogStatus.updatingId = null;
        state.updateBlogStatus.data = action.payload.data;
        state.updateBlogStatus.error = null;

        const target = state.apiBlogs.items.find(
          (item) => item.id === action.payload.id
        );
        if (target) {
          target.status = action.payload.status;
        }
      })
      .addCase(updateBlogStatus.rejected, (state, action) => {
        state.updateBlogStatus.status = "rejected";
        state.updateBlogStatus.loading = false;
        state.updateBlogStatus.updatingId = null;
        state.updateBlogStatus.error =
          action.payload ??
          action.error.message ??
          "Failed to update blog status.";
      })
      .addCase(fetchApiBlogs.pending, (state) => {
        state.apiBlogs.status = "pending";
        state.apiBlogs.loading = true;
        state.apiBlogs.error = null;
      })
      .addCase(fetchApiBlogs.fulfilled, (state, action) => {
        state.apiBlogs.status = "fulfilled";
        state.apiBlogs.loading = false;
        state.apiBlogs.items = action.payload;
        state.apiBlogs.error = null;
      })
      .addCase(fetchApiBlogs.rejected, (state, action) => {
        state.apiBlogs.status = "rejected";
        state.apiBlogs.loading = false;
        state.apiBlogs.error =
          action.payload ?? action.error.message ?? "Failed to fetch blogs.";
      });
  },
});

export const {
  selectPlace,
  clearSelectedPlace,
  setActiveFilter,
  setSearchQuery,
  hydrateAuth,
  logoutUser,
  resetSignupState,
  resetCreateBlogState,
  resetUpdateBlogState,
  resetUpdateBlogStatusState,
  addPlaceBlog,
} = myFunctionSlice.actions;

// Reusable typed selectors
export const selectAllPlaces = (state: { blogs: BlogsState }) =>
  state.blogs.places;
export const selectBlogsStatus = (state: { blogs: BlogsState }) =>
  state.blogs.status;
export const selectBlogsLoading = (state: { blogs: BlogsState }) =>
  state.blogs.loading;
export const selectBlogsError = (state: { blogs: BlogsState }) =>
  state.blogs.error;
export const selectSelectedPlace = (state: { blogs: BlogsState }) =>
  state.blogs.selectedPlace;
export const selectActiveFilter = (state: { blogs: BlogsState }) =>
  state.blogs.activeFilter;
export const selectSearchQuery = (state: { blogs: BlogsState }) =>
  state.blogs.searchQuery;
export const selectAuth = (state: { blogs: BlogsState }) => state.blogs.auth;
export const selectAuthLoading = (state: { blogs: BlogsState }) =>
  state.blogs.auth.loading;
export const selectAuthError = (state: { blogs: BlogsState }) =>
  state.blogs.auth.error;
export const selectAccessToken = (state: { blogs: BlogsState }) =>
  state.blogs.auth.accessToken;
export const selectSignupState = (state: { blogs: BlogsState }) =>
  state.blogs.signup;
export const selectSignupStatus = (state: { blogs: BlogsState }) =>
  state.blogs.signup.status;
export const selectSignupLoading = (state: { blogs: BlogsState }) =>
  state.blogs.signup.loading;
export const selectSignupError = (state: { blogs: BlogsState }) =>
  state.blogs.signup.error;
export const selectSignupData = (state: { blogs: BlogsState }) =>
  state.blogs.signup.data;
export const selectCreateBlogState = (state: { blogs: BlogsState }) =>
  state.blogs.createBlog;
export const selectCreateBlogStatus = (state: { blogs: BlogsState }) =>
  state.blogs.createBlog.status;
export const selectCreateBlogLoading = (state: { blogs: BlogsState }) =>
  state.blogs.createBlog.loading;
export const selectCreateBlogError = (state: { blogs: BlogsState }) =>
  state.blogs.createBlog.error;
export const selectCreateBlogData = (state: { blogs: BlogsState }) =>
  state.blogs.createBlog.data;
export const selectUpdateBlogState = (state: { blogs: BlogsState }) =>
  state.blogs.updateBlog;
export const selectUpdateBlogStatus = (state: { blogs: BlogsState }) =>
  state.blogs.updateBlog.status;
export const selectUpdateBlogLoading = (state: { blogs: BlogsState }) =>
  state.blogs.updateBlog.loading;
export const selectUpdateBlogError = (state: { blogs: BlogsState }) =>
  state.blogs.updateBlog.error;
export const selectUpdateBlogData = (state: { blogs: BlogsState }) =>
  state.blogs.updateBlog.data;
export const selectUpdateBlogStatusState = (state: { blogs: BlogsState }) =>
  state.blogs.updateBlogStatus;
export const selectUpdateBlogStatusLoading = (state: { blogs: BlogsState }) =>
  state.blogs.updateBlogStatus.loading;
export const selectUpdateBlogStatusUpdatingId = (state: {
  blogs: BlogsState;
}) => state.blogs.updateBlogStatus.updatingId;
export const selectUpdateBlogStatusError = (state: { blogs: BlogsState }) =>
  state.blogs.updateBlogStatus.error;
export const selectApiBlogs = (state: { blogs: BlogsState }) =>
  state.blogs.apiBlogs.items;
export const selectApiBlogsStatus = (state: { blogs: BlogsState }) =>
  state.blogs.apiBlogs.status;
export const selectApiBlogsLoading = (state: { blogs: BlogsState }) =>
  state.blogs.apiBlogs.loading;
export const selectApiBlogsError = (state: { blogs: BlogsState }) =>
  state.blogs.apiBlogs.error;

export default myFunctionSlice.reducer;
