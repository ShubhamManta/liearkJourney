import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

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

export interface AuthState {
  isAuthenticated: boolean;
  email: string | null;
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
  },
};

/**
 * Async thunk to fetch hotel blog stories into the Redux store.
 * Tracks pending -> fulfilled | rejected lifecycle states via extraReducers.
 */
export const fetchBlogs = createAsyncThunk<
  PlaceBlog[],
  { simulateError?: boolean } | void,
  { rejectValue: string }
>("blogs/fetchBlogs", async (options, { rejectWithValue }) => {
  try {
    // Brief simulated latency so the UI displays the pending loading state
    await new Promise((resolve) => setTimeout(resolve, 400));

    if (options?.simulateError) {
      throw new Error(
        "Unable to load hotel stories right now. Please try again."
      );
    }

    return INITIAL_PLACES_DATA;
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Something went wrong while fetching hotel blogs.";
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
    loginUser: (state, action: PayloadAction<{ email: string }>) => {
      state.auth.isAuthenticated = true;
      state.auth.email = action.payload.email;
    },
    logoutUser: (state) => {
      state.auth.isAuthenticated = false;
      state.auth.email = null;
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
      });
  },
});

export const {
  selectPlace,
  clearSelectedPlace,
  setActiveFilter,
  setSearchQuery,
  loginUser,
  logoutUser,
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

export default myFunctionSlice.reducer;
