export type LeadStatus = "Open" | "Verified" | "Booked" | "Closed";
export type ContactQuality = "Hot" | "Warm" | "Cold";
export type ContactStatus = "Open" | "Booked" | "Closed";
export type CallBucket = "Overdue" | "Today" | "Upcoming";
export type CallStatus = "Overdue" | "Due today" | "Due soon" | "Upcoming" | "Done";
export type CrmBookingStatus = "Upcoming" | "On tour now" | "Completed" | "Cancelled";
export type DateRangePreset =
  | "Today"
  | "Last 7 days"
  | "This month"
  | "Last month"
  | "Custom";

export interface CrmAttendance {
  checkedIn: boolean;
  checkedInAt: string | null;
  status: "Absent" | "Checked in";
  officeTime: string;
  shiftDuration: string;
}

export interface CrmLead {
  id: string;
  name: string;
  phone: string;
  destination: string;
  source: string;
  assignedTo: string;
  assignedAgo: string;
  periodBucket: "Today" | "Yesterday" | "Last 7 days" | "This month";
  status: LeadStatus;
  hasScheduledCall?: boolean;
}

export interface CrmContact {
  id: string;
  name: string;
  phone: string;
  destination: string;
  source: string;
  quality: ContactQuality;
  status: ContactStatus;
  assignedTo: string;
  assignedAgo: string;
  periodBucket: "Today" | "Yesterday" | "Last 7 days" | "This month";
  hasScheduledCall?: boolean;
}

export interface CrmCall {
  id: string;
  customerName: string;
  phone: string;
  packageName: string;
  time: string;
  bucket: CallBucket;
  status: CallStatus;
  assignedTo: string;
  notes: string;
  done: boolean;
}

export interface CrmBooking {
  id: string;
  reference: string;
  guestName: string;
  phone: string;
  packageName: string;
  travelDates: string;
  guests: string;
  total: number;
  received: number;
  handledBy: string;
  status: CrmBookingStatus;
}

export interface CrmDestination {
  id: string;
  name: string;
  description: string;
  packageCount: number;
  coverImage?: string;
  active: boolean;
}

export interface CrmLibraryDay {
  id: string;
  title: string;
  description: string;
  city: string;
  mealPlan: string;
  inPackages: number;
  ready: boolean;
}

export interface CrmHotelTier {
  tier: "Deluxe" | "Super Deluxe" | "Luxury" | "Premium" | "On Demand";
  hotelName: string;
}

export interface CrmCityHotels {
  id: string;
  city: string;
  libraryDays: number;
  tiers: CrmHotelTier[];
  active: boolean;
}

export interface CrmChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

export interface CrmNotification {
  id: string;
  title: string;
  detail: string;
  time: string;
  tone: "blue" | "green" | "amber";
  read: boolean;
}

export interface CrmTeamMemberPerf {
  id: string;
  name: string;
  conversionPct: number;
  rating: "Excellent" | "Good" | "Average";
  leads: number;
  verified: number;
  booked: number;
  closed: number;
}

export interface CrmDailyLeadPoint {
  day: string;
  count: number;
}

export interface CrmInsightBar {
  label: string;
  count: number;
  color: string;
}

export interface CrmState {
  status: "idle" | "pending" | "fulfilled" | "rejected";
  loading: boolean;
  error: string | null;
  lastSyncedAt: string | null;
  dateRange: DateRangePreset;
  dateRangeLabel: string;
  attendance: CrmAttendance;
  trialDaysLeft: number;
  trialEndsDate: string;
  teamSeatsUsed: number;
  teamSeatsTotal: number;
  followUpsPending: number;
  followUpsTotal: number;
  leadsPerDay: CrmDailyLeadPoint[];
  insights: {
    sources: CrmInsightBar[];
    destinations: CrmInsightBar[];
    whyClosed: CrmInsightBar[];
  };
  teamPerformance: CrmTeamMemberPerf[];
  checklist: CrmChecklistItem[];
  notifications: CrmNotification[];
  leads: CrmLead[];
  contacts: CrmContact[];
  calls: CrmCall[];
  bookings: CrmBooking[];
  destinations: CrmDestination[];
  dayLibrary: CrmLibraryDay[];
  cityHotels: CrmCityHotels[];
  teamMembers: string[];
}

export const INITIAL_CRM_STATE: CrmState = {
  status: "idle",
  loading: false,
  error: null,
  lastSyncedAt: null,
  dateRange: "Last 7 days",
  dateRangeLabel: "Whole company · 2026-11-27 to 2026-12-03",
  attendance: {
    checkedIn: false,
    checkedInAt: null,
    status: "Absent",
    officeTime: "10:00 AM",
    shiftDuration: "8h full day",
  },
  trialDaysLeft: 3,
  trialEndsDate: "6 Dec 2026",
  teamSeatsUsed: 3,
  teamSeatsTotal: 5,
  followUpsPending: 4,
  followUpsTotal: 14,
  leadsPerDay: [
    { day: "Thu", count: 3 },
    { day: "Fri", count: 5 },
    { day: "Sat", count: 4 },
    { day: "Sun", count: 2 },
    { day: "Mon", count: 5 },
    { day: "Tue", count: 4 },
    { day: "Wed", count: 5 },
  ],
  insights: {
    sources: [
      { label: "Instagram Ads", count: 10, color: "#4f46e5" },
      { label: "WhatsApp Inquiry", count: 8, color: "#059669" },
      { label: "Website Form", count: 6, color: "#2563eb" },
      { label: "Partner Referral", count: 4, color: "#f59e0b" },
    ],
    destinations: [
      { label: "Kerala Backwaters", count: 9, color: "#059669" },
      { label: "Himachal & Manali", count: 8, color: "#2563eb" },
      { label: "Goa Beach Escape", count: 6, color: "#f59e0b" },
      { label: "Kashmir Valley", count: 5, color: "#4f46e5" },
    ],
    whyClosed: [
      { label: "Budget mismatch", count: 5, color: "#e11d48" },
      { label: "Booked competitor", count: 3, color: "#f97316" },
      { label: "Trip postponed", count: 2, color: "#64748b" },
      { label: "Unreachable", count: 1, color: "#94a3b8" },
    ],
  },
  teamPerformance: [
    {
      id: "perf-1",
      name: "Raman",
      conversionPct: 33,
      rating: "Excellent",
      leads: 12,
      verified: 10,
      booked: 4,
      closed: 1,
    },
    {
      id: "perf-2",
      name: "Shubham",
      conversionPct: 20,
      rating: "Good",
      leads: 10,
      verified: 8,
      booked: 2,
      closed: 1,
    },
  ],
  checklist: [
    { id: "chk-1", label: "Add your team", done: true },
    { id: "chk-2", label: "Add or import your leads", done: true },
    { id: "chk-3", label: "Complete company details", done: false },
    { id: "chk-4", label: "Set up campaigns and packages", done: false },
  ],
  notifications: [
    {
      id: "notif-1",
      title: "New Kerala inquiry assigned to Raman",
      detail: "Budget ₹65,000 · 4 adults via WhatsApp",
      time: "12m ago",
      tone: "blue",
      read: false,
    },
    {
      id: "notif-2",
      title: "Booking confirmed: Goa Honeymoon 4N",
      detail: "Advance payment received · ₹24,000",
      time: "1h ago",
      tone: "green",
      read: false,
    },
    {
      id: "notif-3",
      title: "Follow-up call due with Ananya Verma",
      detail: "Scheduled today at 11:30 AM · Kerala quote",
      time: "2h ago",
      tone: "amber",
      read: true,
    },
    {
      id: "notif-4",
      title: "December 2026 payroll ready for preparation",
      detail: "Synced 2 active team members from Team directory",
      time: "Today · 10:15 AM",
      tone: "blue",
      read: true,
    },
  ],
  leads: [
    {
      id: "lead-1",
      name: "Ravi",
      phone: "+91 90909 09090",
      destination: "",
      source: "Direct",
      assignedTo: "Shubham",
      assignedAgo: "4d ago",
      periodBucket: "Last 7 days",
      status: "Open",
      hasScheduledCall: false,
    },
    {
      id: "lead-2",
      name: "Ananya Verma",
      phone: "+91 98201 44510",
      destination: "Kerala Backwaters",
      source: "WhatsApp",
      assignedTo: "Raman",
      assignedAgo: "Today",
      periodBucket: "Today",
      status: "Open",
      hasScheduledCall: true,
    },
    {
      id: "lead-3",
      name: "Rohan Malhotra",
      phone: "+91 98114 77290",
      destination: "Kashmir Valley",
      source: "Instagram",
      assignedTo: "Shubham",
      assignedAgo: "Yesterday",
      periodBucket: "Yesterday",
      status: "Verified",
      hasScheduledCall: true,
    },
    {
      id: "lead-4",
      name: "Meera Nair",
      phone: "+91 97450 11284",
      destination: "Goa Beach Escape",
      source: "Website",
      assignedTo: "Priya",
      assignedAgo: "2d ago",
      periodBucket: "Last 7 days",
      status: "Booked",
      hasScheduledCall: false,
    },
    {
      id: "lead-5",
      name: "Vikram Joshi",
      phone: "+91 98712 33409",
      destination: "Manali",
      source: "Referral",
      assignedTo: "Raman",
      assignedAgo: "14d ago",
      periodBucket: "This month",
      status: "Closed",
      hasScheduledCall: false,
    },
  ],
  contacts: [
    {
      id: "contact-1",
      name: "Rohan Malhotra",
      phone: "+91 98114 77290",
      destination: "Kashmir Valley",
      source: "Instagram",
      quality: "Hot",
      status: "Open",
      assignedTo: "Shubham",
      assignedAgo: "Yesterday",
      periodBucket: "Yesterday",
      hasScheduledCall: true,
    },
    {
      id: "contact-2",
      name: "Ananya Verma",
      phone: "+91 98201 44510",
      destination: "Kerala Backwaters",
      source: "WhatsApp",
      quality: "Hot",
      status: "Open",
      assignedTo: "Raman",
      assignedAgo: "Today",
      periodBucket: "Today",
      hasScheduledCall: true,
    },
    {
      id: "contact-3",
      name: "Meera Nair",
      phone: "+91 97450 11284",
      destination: "Goa Beach Escape",
      source: "Website",
      quality: "Warm",
      status: "Booked",
      assignedTo: "Priya",
      assignedAgo: "2d ago",
      periodBucket: "Last 7 days",
      hasScheduledCall: false,
    },
    {
      id: "contact-4",
      name: "Karan Kapoor",
      phone: "+91 98330 61920",
      destination: "Andaman Islands",
      source: "Direct",
      quality: "Cold",
      status: "Open",
      assignedTo: "Raman",
      assignedAgo: "5d ago",
      periodBucket: "Last 7 days",
      hasScheduledCall: false,
    },
    {
      id: "contact-5",
      name: "Sonia Mehta",
      phone: "+91 99204 88102",
      destination: "Rajasthan Heritage",
      source: "Referral",
      quality: "Warm",
      status: "Closed",
      assignedTo: "Priya",
      assignedAgo: "11d ago",
      periodBucket: "This month",
      hasScheduledCall: false,
    },
  ],
  calls: [
    {
      id: "call-1",
      customerName: "Ananya Verma",
      phone: "+91 98201 44510",
      packageName: "Kerala Backwaters · 5N/6D",
      time: "11:30 AM",
      bucket: "Today",
      status: "Due today",
      assignedTo: "Shubham",
      notes: "Confirm houseboat deluxe vs premium quote",
      done: false,
    },
    {
      id: "call-2",
      customerName: "Rohan Malhotra",
      phone: "+91 98114 77290",
      packageName: "Kashmir Valley · Family",
      time: "02:15 PM",
      bucket: "Today",
      status: "Due today",
      assignedTo: "Shubham",
      notes: "Share Gulmarg gondola timings & hotel options",
      done: false,
    },
    {
      id: "call-3",
      customerName: "Meera Nair",
      phone: "+91 97450 11284",
      packageName: "Goa Resort Package",
      time: "04:45 PM",
      bucket: "Upcoming",
      status: "Done",
      assignedTo: "Priya",
      notes: "Final voucher shared over WhatsApp",
      done: true,
    },
    {
      id: "call-4",
      customerName: "Vikram Joshi",
      phone: "+91 98712 33409",
      packageName: "Himachal Escape · 4N/5D",
      time: "Yesterday · 06:00 PM",
      bucket: "Overdue",
      status: "Overdue",
      assignedTo: "Raman",
      notes: "Follow up on revised Manali resort quote",
      done: false,
    },
  ],
  bookings: [
    {
      id: "bk-1",
      reference: "BK-2026-101",
      guestName: "Meera Nair",
      phone: "+91 97450 11284",
      packageName: "Goa Beach Escape · 4N/5D",
      travelDates: "14 Dec – 18 Dec 2026",
      guests: "2 Adults",
      total: 48000,
      received: 24000,
      handledBy: "Priya",
      status: "Upcoming",
    },
    {
      id: "bk-2",
      reference: "BK-2026-102",
      guestName: "Ananya Verma",
      phone: "+91 98201 44510",
      packageName: "Kerala Backwaters · 5N/6D",
      travelDates: "20 Dec – 25 Dec 2026",
      guests: "4 Adults",
      total: 76000,
      received: 45000,
      handledBy: "Raman",
      status: "Upcoming",
    },
    {
      id: "bk-3",
      reference: "BK-2026-103",
      guestName: "Rohan Malhotra",
      phone: "+91 98114 77290",
      packageName: "Kashmir Valley · 6N/7D",
      travelDates: "27 Nov – 03 Dec 2026",
      guests: "2 Adults · 2 Kids",
      total: 112000,
      received: 112000,
      handledBy: "Shubham",
      status: "On tour now",
    },
    {
      id: "bk-4",
      reference: "BK-2026-104",
      guestName: "Karan Kapoor",
      phone: "+91 98330 61920",
      packageName: "Himachal Escape · 5N/6D",
      travelDates: "10 Nov – 15 Nov 2026",
      guests: "2 Adults",
      total: 84000,
      received: 84000,
      handledBy: "Raman",
      status: "Completed",
    },
    {
      id: "bk-5",
      reference: "BK-2026-105",
      guestName: "Sonia Mehta",
      phone: "+91 99204 88102",
      packageName: "Rajasthan Heritage · 4N/5D",
      travelDates: "02 Nov – 06 Nov 2026",
      guests: "2 Adults",
      total: 52000,
      received: 0,
      handledBy: "Priya",
      status: "Cancelled",
    },
  ],
  destinations: [
    {
      id: "dest-1",
      name: "Himachal",
      description:
        "Shimla, Manali, Solang Valley & Kasol prebuilt itineraries for families and couples.",
      packageCount: 4,
      coverImage: "himachal-cover.jpg",
      active: true,
    },
    {
      id: "dest-2",
      name: "Kerala",
      description:
        "Munnar tea estates, Thekkady wildlife and Alleppey houseboat packages.",
      packageCount: 3,
      coverImage: "kerala-backwaters.jpg",
      active: true,
    },
    {
      id: "dest-3",
      name: "Goa",
      description:
        "North & South Goa beach resorts with airport transfers and water sports.",
      packageCount: 2,
      active: true,
    },
  ],
  dayLibrary: [
    {
      id: "day-1",
      title: "Shimla sightseeing",
      description:
        "We will cover major town spots including Mall Road & Christ Church",
      city: "Shimla",
      mealPlan: "Dinner",
      inPackages: 0,
      ready: true,
    },
    {
      id: "day-2",
      title: "Shimla native places",
      description:
        "We will cover city native places, Jakhoo Temple & Kufri ridge",
      city: "Shimla",
      mealPlan: "Dinner",
      inPackages: 0,
      ready: true,
    },
    {
      id: "day-3",
      title: "Manali local & Solang valley sightseeing",
      description:
        "Morning after breakfast head to Solang Valley ropeway & Hadimba Temple",
      city: "Manali",
      mealPlan: "Breakfast & Dinner",
      inPackages: 2,
      ready: true,
    },
  ],
  cityHotels: [
    {
      id: "city-1",
      city: "Shimla",
      libraryDays: 2,
      active: true,
      tiers: [
        { tier: "Deluxe", hotelName: "Hotel Victory" },
        { tier: "Super Deluxe", hotelName: "Flower Hall" },
        { tier: "Luxury", hotelName: "Tripple H" },
        { tier: "Premium", hotelName: "Cicil" },
        { tier: "On Demand", hotelName: "Dimonds" },
      ],
    },
    {
      id: "city-2",
      city: "Manali",
      libraryDays: 1,
      active: true,
      tiers: [
        { tier: "Deluxe", hotelName: "Snow Crest Manor" },
        { tier: "Super Deluxe", hotelName: "Apple Country" },
        { tier: "Luxury", hotelName: "Span Resort" },
        { tier: "Premium", hotelName: "Manu Allaya" },
        { tier: "On Demand", hotelName: "The Himalayan" },
      ],
    },
    {
      id: "city-3",
      city: "Munnar",
      libraryDays: 1,
      active: true,
      tiers: [
        { tier: "Deluxe", hotelName: "Tea Valley Resort" },
        { tier: "Super Deluxe", hotelName: "Blanket Hotel" },
        { tier: "Luxury", hotelName: "Fragrant Nature" },
        { tier: "Premium", hotelName: "Chandys Windy Woods" },
        { tier: "On Demand", hotelName: "Spice Tree" },
      ],
    },
  ],
  teamMembers: ["Shubham", "Priya", "Raman", "Neha", "Arjun", "Rohan"],
};

export const LEAD_SOURCES = [
  "Direct",
  "Web form",
  "Social media (SMM)",
  "Paid ads",
  "Referral",
  "Phone call",
  "WhatsApp",
  "Email",
  "Walk-in",
];

export const CONTACT_SOURCES = [
  "Direct",
  "WhatsApp",
  "Instagram",
  "Website",
  "Referral",
];

export const SAVED_TOUR_PACKAGES = [
  "Goa Beach Escape · 4N/5D",
  "Kerala Backwaters · 5N/6D",
  "Kashmir Valley · 6N/7D",
  "Himachal Escape · 5N/6D",
];

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
