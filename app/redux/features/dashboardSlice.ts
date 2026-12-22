import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type BookingStatus = "Paid" | "Pending" | "Checked In" | "Cancelled";

export interface Booking {
  id: string;
  invoice: string;
  guestName: string;
  guestEmail: string;
  hotelName: string;
  city: string;
  roomType: string;
  guestsCount: number;
  checkIn: string;
  checkOut: string;
  nights: number;
  amount: number;
  status: BookingStatus;
  source: "Direct" | "Blog Portal" | "Travel Agent" | "Walk-in";
}

export interface InquiryMessage {
  id: string;
  sender: "guest" | "hotel";
  text: string;
  time: string;
}

export type InquiryStatus = "Unread" | "Pending" | "Resolved";

export interface Inquiry {
  id: string;
  guestName: string;
  initials: string;
  avatarColor: string;
  email: string;
  hotelName: string;
  subject: string;
  preview: string;
  time: string;
  status: InquiryStatus;
  priority: "High" | "Normal";
  checkInWindow: string;
  partySize: string;
  messages: InquiryMessage[];
}

export interface UpcomingItem {
  id: string;
  title: string;
  hotelName: string;
  date: string; // YYYY-MM-DD
  dayLabel: string;
  time: string;
  type: "Check-in" | "Check-out" | "VIP Arrival" | "Event" | "Invoice Due";
  guests?: string;
}

export interface PropertyDocument {
  id: string;
  title: string;
  hotelName: string;
  category: "Invoice" | "Agreement" | "Blog Draft" | "Compliance";
  updatedAt: string;
  size: string;
  status: "Verified" | "Pending Review" | "Draft";
}

export interface GuestUser {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
  email: string;
  phone: string;
  city: string;
  role: "Guest" | "VIP Guest" | "Hotel Manager" | "Concierge";
  stays: number;
  totalSpent: number;
  lastStay: string;
}

export interface DashboardNotification {
  id: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
}

export interface RevenuePoint {
  label: string;
  revenue: number;
  bookings: number;
  inquiries: number;
  highlight?: "obsidian" | "lime";
}

export interface DashboardState {
  darkMode: boolean;
  searchQuery: string;
  revenueRange: "7d" | "30d";
  bookings: Booking[];
  inquiries: Inquiry[];
  upcomingEvents: UpcomingItem[];
  documents: PropertyDocument[];
  users: GuestUser[];
  notifications: DashboardNotification[];
  weeklyRevenue: RevenuePoint[];
  monthlyRevenue: RevenuePoint[];
}

const initialState: DashboardState = {
  darkMode: false,
  searchQuery: "",
  revenueRange: "7d",
  weeklyRevenue: [
    { label: "Mon", revenue: 6420, bookings: 11, inquiries: 19 },
    { label: "Tue", revenue: 8150, bookings: 14, inquiries: 23 },
    { label: "Wed", revenue: 7240, bookings: 12, inquiries: 18 },
    { label: "Thu", revenue: 10480, bookings: 18, inquiries: 27 },
    { label: "Fri", revenue: 9120, bookings: 16, inquiries: 25 },
    {
      label: "Sat",
      revenue: 14680,
      bookings: 24,
      inquiries: 34,
      highlight: "obsidian",
    },
    {
      label: "Sun",
      revenue: 12190,
      bookings: 21,
      inquiries: 29,
      highlight: "lime",
    },
  ],
  monthlyRevenue: [
    { label: "Wk 1", revenue: 32400, bookings: 54, inquiries: 88 },
    { label: "Wk 2", revenue: 38900, bookings: 63, inquiries: 104 },
    {
      label: "Wk 3",
      revenue: 46200,
      bookings: 78,
      inquiries: 121,
      highlight: "obsidian",
    },
    {
      label: "Wk 4",
      revenue: 41850,
      bookings: 71,
      inquiries: 112,
      highlight: "lime",
    },
  ],
  bookings: [
    {
      id: "bk-101",
      invoice: "INV_00075",
      guestName: "Aarav Mehta",
      guestEmail: "aarav.mehta@example.com",
      hotelName: "Span Resort & Spa",
      city: "Manali",
      roomType: "Riverside Luxury Suite",
      guestsCount: 4,
      checkIn: "26 Dec, 2026",
      checkOut: "30 Dec, 2026",
      nights: 4,
      amount: 3240,
      status: "Pending",
      source: "Blog Portal",
    },
    {
      id: "bk-102",
      invoice: "INV_00074",
      guestName: "Priya Sharma",
      guestEmail: "priya.s@example.com",
      hotelName: "Taj Theog Resort & Spa",
      city: "Theog",
      roomType: "Himalayan Panorama Villa",
      guestsCount: 2,
      checkIn: "25 Dec, 2026",
      checkOut: "29 Dec, 2026",
      nights: 4,
      amount: 4200,
      status: "Paid",
      source: "Direct",
    },
    {
      id: "bk-103",
      invoice: "INV_00073",
      guestName: "Rohan Kapoor",
      guestEmail: "rohan.k@example.com",
      hotelName: "Blue Poppy Resort",
      city: "Auli",
      roomType: "Snow Pine Cottage",
      guestsCount: 3,
      checkIn: "24 Dec, 2026",
      checkOut: "27 Dec, 2026",
      nights: 3,
      amount: 1860,
      status: "Paid",
      source: "Blog Portal",
    },
    {
      id: "bk-104",
      invoice: "INV_00072",
      guestName: "Meera Nair",
      guestEmail: "meera.nair@example.com",
      hotelName: "Sterling Mussoorie",
      city: "Mussoorie",
      roomType: "Doon Valley Family Suite",
      guestsCount: 5,
      checkIn: "22 Dec, 2026",
      checkOut: "26 Dec, 2026",
      nights: 4,
      amount: 2490,
      status: "Checked In",
      source: "Travel Agent",
    },
    {
      id: "bk-105",
      invoice: "INV_00071",
      guestName: "Vikram Desai",
      guestEmail: "vikram.d@example.com",
      hotelName: "Welcomhotel Hamsa",
      city: "Manali",
      roomType: "Orchard Premier Room",
      guestsCount: 2,
      checkIn: "28 Dec, 2026",
      checkOut: "02 Jan, 2027",
      nights: 5,
      amount: 5150,
      status: "Pending",
      source: "Blog Portal",
    },
    {
      id: "bk-106",
      invoice: "INV_00070",
      guestName: "Ananya Iyer",
      guestEmail: "ananya.i@example.com",
      hotelName: "Taj Theog Resort & Spa",
      city: "Theog",
      roomType: "Cedar Forest Deluxe",
      guestsCount: 2,
      checkIn: "23 Dec, 2026",
      checkOut: "26 Dec, 2026",
      nights: 3,
      amount: 2780,
      status: "Paid",
      source: "Direct",
    },
    {
      id: "bk-107",
      invoice: "INV_00069",
      guestName: "Kabir Verma",
      guestEmail: "kabir.v@example.com",
      hotelName: "Blue Poppy Resort",
      city: "Auli",
      roomType: "Alpine View Chalet",
      guestsCount: 2,
      checkIn: "29 Dec, 2026",
      checkOut: "01 Jan, 2027",
      nights: 3,
      amount: 1940,
      status: "Cancelled",
      source: "Walk-in",
    },
  ],
  inquiries: [
    {
      id: "inq-1",
      guestName: "Aarav Mehta",
      initials: "AM",
      avatarColor: "bg-[#181726] text-[#dcf763]",
      email: "aarav.mehta@example.com",
      hotelName: "Span Resort & Spa",
      subject: "Invoice confirmation & riverside view request",
      preview: "Can you confirm the riverside suite invoice and early check-in?",
      time: "09:42",
      status: "Unread",
      priority: "High",
      checkInWindow: "26–30 Dec, 2026",
      partySize: "4 Adults",
      messages: [
        {
          id: "m1",
          sender: "guest",
          text: "Hi team, I read your Manali blog dispatch on LieArkJourney and requested INV_00075.",
          time: "09:40",
        },
        {
          id: "m2",
          sender: "guest",
          text: "Can you confirm the riverside suite invoice and whether early check-in around 11 AM is possible?",
          time: "09:42",
        },
      ],
    },
    {
      id: "inq-2",
      guestName: "Nisha Kulkarni",
      initials: "NK",
      avatarColor: "bg-[#dcf763] text-[#181726]",
      email: "nisha.k@example.com",
      hotelName: "Blue Poppy Resort",
      subject: "Ski instructor & cottage heater availability",
      preview: "Looking for 2 wooden cottages with skiing access in January...",
      time: "08:15",
      status: "Unread",
      priority: "High",
      checkInWindow: "10–14 Jan, 2027",
      partySize: "5 Adults, 1 Child",
      messages: [
        {
          id: "m3",
          sender: "guest",
          text: "Hello! Your Auli snowfall blog looked wonderful. Do you have 2 wooden cottages open from Jan 10?",
          time: "08:14",
        },
        {
          id: "m4",
          sender: "guest",
          text: "Also, do you bundle skiing access or instructor passes with the stay?",
          time: "08:15",
        },
      ],
    },
    {
      id: "inq-3",
      guestName: "Siddharth Rao",
      initials: "SR",
      avatarColor: "bg-sky-100 text-sky-900",
      email: "sid.rao@example.com",
      hotelName: "Taj Theog Resort & Spa",
      subject: "New Year gala dinner & wellness spa slot",
      preview: "Sent the group itinerary sheet for 8 guests arriving Dec 30.",
      time: "07:50",
      status: "Pending",
      priority: "Normal",
      checkInWindow: "30 Dec – 02 Jan",
      partySize: "8 Adults",
      messages: [
        {
          id: "m5",
          sender: "guest",
          text: "Sent the group itinerary sheet for 8 guests arriving Dec 30. Could we reserve the spa deck at 4 PM?",
          time: "07:50",
        },
        {
          id: "m6",
          sender: "hotel",
          text: "Thank you Siddharth! Our concierge is verifying couple & group spa slots and will confirm shortly.",
          time: "08:02",
        },
      ],
    },
    {
      id: "inq-4",
      guestName: "Kavita Joshi",
      initials: "KJ",
      avatarColor: "bg-amber-100 text-amber-900",
      email: "kavita.j@example.com",
      hotelName: "Sterling Mussoorie",
      subject: "Family holiday package & indoor activities",
      preview: "Thanks for confirming the valley-view connecting rooms!",
      time: "Yesterday",
      status: "Resolved",
      priority: "Normal",
      checkInWindow: "04–08 Jan, 2027",
      partySize: "2 Adults, 2 Kids",
      messages: [
        {
          id: "m7",
          sender: "guest",
          text: "Do you have connecting valley-view rooms suitable for kids?",
          time: "Yesterday",
        },
        {
          id: "m8",
          sender: "hotel",
          text: "Yes, we have reserved connecting Doon Valley suites for your dates.",
          time: "Yesterday",
        },
        {
          id: "m9",
          sender: "guest",
          text: "Thanks for confirming the valley-view connecting rooms!",
          time: "Yesterday",
        },
      ],
    },
  ],
  upcomingEvents: [
    {
      id: "ev-1",
      title: "VIP Arrival · Mehta Family",
      hotelName: "Span Resort & Spa",
      date: "2026-12-22",
      dayLabel: "Today",
      time: "02:00 PM",
      type: "VIP Arrival",
      guests: "4 guests",
    },
    {
      id: "ev-2",
      title: "Check-in · Meera Nair (5 Guests)",
      hotelName: "Sterling Mussoorie",
      date: "2026-12-22",
      dayLabel: "Today",
      time: "03:30 PM",
      type: "Check-in",
      guests: "5 guests",
    },
    {
      id: "ev-3",
      title: "Check-out · 11 Scheduled Departures",
      hotelName: "All Partner Properties",
      date: "2026-12-23",
      dayLabel: "Tomorrow",
      time: "11:00 AM",
      type: "Check-out",
      guests: "11 rooms",
    },
    {
      id: "ev-4",
      title: "Invoice Due · INV_00075 & INV_00071",
      hotelName: "Span Resort / Welcomhotel",
      date: "2026-12-24",
      dayLabel: "Dec 24",
      time: "05:00 PM",
      type: "Invoice Due",
      guests: "$8,390 pending",
    },
    {
      id: "ev-5",
      title: "Winter Skiing Group Check-in",
      hotelName: "Blue Poppy Resort",
      date: "2026-12-25",
      dayLabel: "Dec 25",
      time: "01:00 PM",
      type: "Event",
      guests: "14 guests",
    },
    {
      id: "ev-6",
      title: "Himalayan Bonfire & Gala Dinner",
      hotelName: "Taj Theog Resort & Spa",
      date: "2026-12-26",
      dayLabel: "Dec 26",
      time: "07:30 PM",
      type: "Event",
      guests: "32 guests",
    },
  ],
  documents: [
    {
      id: "doc-1",
      title: "INV_00075 — Span Resort Group Stay",
      hotelName: "Span Resort & Spa",
      category: "Invoice",
      updatedAt: "22 Dec, 2026",
      size: "248 KB",
      status: "Pending Review",
    },
    {
      id: "doc-2",
      title: "Winter Skiing Guide — Blog Story Draft",
      hotelName: "Blue Poppy Resort",
      category: "Blog Draft",
      updatedAt: "21 Dec, 2026",
      size: "1.4 MB",
      status: "Draft",
    },
    {
      id: "doc-3",
      title: "2027 Partner Commission Agreement",
      hotelName: "Taj Theog Resort & Spa",
      category: "Agreement",
      updatedAt: "18 Dec, 2026",
      size: "820 KB",
      status: "Verified",
    },
    {
      id: "doc-4",
      title: "Fire Safety & Hospitality Compliance",
      hotelName: "Sterling Mussoorie",
      category: "Compliance",
      updatedAt: "15 Dec, 2026",
      size: "510 KB",
      status: "Verified",
    },
    {
      id: "doc-5",
      title: "Apple Orchard Season Editorial Copy",
      hotelName: "Welcomhotel Hamsa",
      category: "Blog Draft",
      updatedAt: "12 Dec, 2026",
      size: "690 KB",
      status: "Verified",
    },
  ],
  users: [
    {
      id: "u-1",
      name: "Priya Sharma",
      initials: "PS",
      avatarColor: "bg-[#dcf763] text-[#181726]",
      email: "priya.s@example.com",
      phone: "+91 98101 22419",
      city: "New Delhi",
      role: "VIP Guest",
      stays: 7,
      totalSpent: 16480,
      lastStay: "Taj Theog Resort & Spa",
    },
    {
      id: "u-2",
      name: "Aarav Mehta",
      initials: "AM",
      avatarColor: "bg-[#181726] text-[#dcf763]",
      email: "aarav.mehta@example.com",
      phone: "+91 98204 55102",
      city: "Mumbai",
      role: "Guest",
      stays: 3,
      totalSpent: 8920,
      lastStay: "Span Resort & Spa",
    },
    {
      id: "u-3",
      name: "Meera Nair",
      initials: "MN",
      avatarColor: "bg-emerald-100 text-emerald-900",
      email: "meera.nair@example.com",
      phone: "+91 94471 88210",
      city: "Bengaluru",
      role: "VIP Guest",
      stays: 5,
      totalSpent: 11250,
      lastStay: "Sterling Mussoorie",
    },
    {
      id: "u-4",
      name: "Devendra Singh",
      initials: "DS",
      avatarColor: "bg-indigo-100 text-indigo-900",
      email: "devendra@spanresorts.com",
      phone: "+91 98160 11209",
      city: "Manali",
      role: "Hotel Manager",
      stays: 0,
      totalSpent: 0,
      lastStay: "Span Resort & Spa",
    },
    {
      id: "u-5",
      name: "Aditi Rawat",
      initials: "AR",
      avatarColor: "bg-amber-100 text-amber-900",
      email: "aditi@bluepoppyauli.in",
      phone: "+91 94120 44398",
      city: "Auli",
      role: "Concierge",
      stays: 0,
      totalSpent: 0,
      lastStay: "Blue Poppy Resort",
    },
    {
      id: "u-6",
      name: "Rohan Kapoor",
      initials: "RK",
      avatarColor: "bg-slate-200 text-slate-900",
      email: "rohan.k@example.com",
      phone: "+91 98711 30421",
      city: "Chandigarh",
      role: "Guest",
      stays: 2,
      totalSpent: 3740,
      lastStay: "Blue Poppy Resort",
    },
  ],
  notifications: [
    {
      id: "n-1",
      title: "New inquiry for Span Resort & Spa",
      detail: "Aarav Mehta asked for early check-in on INV_00075.",
      time: "12m ago",
      read: false,
    },
    {
      id: "n-2",
      title: "Booking confirmed — $4,200",
      detail: "Priya Sharma paid for Himalayan Panorama Villa.",
      time: "1h ago",
      read: false,
    },
    {
      id: "n-3",
      title: "Blog draft uploaded",
      detail: "Blue Poppy Resort submitted Winter Skiing Guide.",
      time: "3h ago",
      read: true,
    },
  ],
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
    setDashboardSearch: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setRevenueRange: (state, action: PayloadAction<"7d" | "30d">) => {
      state.revenueRange = action.payload;
    },
    updateBookingStatus: (
      state,
      action: PayloadAction<{ id: string; status: BookingStatus }>
    ) => {
      const booking = state.bookings.find((b) => b.id === action.payload.id);
      if (booking) {
        booking.status = action.payload.status;
      }
    },
    markInquiryRead: (state, action: PayloadAction<string>) => {
      const inquiry = state.inquiries.find((i) => i.id === action.payload);
      if (inquiry && inquiry.status === "Unread") {
        inquiry.status = "Pending";
      }
    },
    replyToInquiry: (
      state,
      action: PayloadAction<{ id: string; text: string }>
    ) => {
      const inquiry = state.inquiries.find((i) => i.id === action.payload.id);
      if (inquiry && action.payload.text.trim()) {
        inquiry.messages.push({
          id: `msg-${Date.now()}`,
          sender: "hotel",
          text: action.payload.text.trim(),
          time: "Just now",
        });
        inquiry.preview = action.payload.text.trim();
        inquiry.time = "Just now";
        inquiry.status = "Resolved";
      }
    },
    addUpcomingEvent: (
      state,
      action: PayloadAction<Omit<UpcomingItem, "id">>
    ) => {
      state.upcomingEvents.unshift({
        ...action.payload,
        id: `ev-${Date.now()}`,
      });
    },
    markAllNotificationsRead: (state) => {
      state.notifications.forEach((n) => {
        n.read = true;
      });
    },
  },
});

export const {
  toggleDarkMode,
  setDashboardSearch,
  setRevenueRange,
  updateBookingStatus,
  markInquiryRead,
  replyToInquiry,
  addUpcomingEvent,
  markAllNotificationsRead,
} = dashboardSlice.actions;

export const selectDashboard = (state: { dashboard: DashboardState }) =>
  state.dashboard;

export default dashboardSlice.reducer;
