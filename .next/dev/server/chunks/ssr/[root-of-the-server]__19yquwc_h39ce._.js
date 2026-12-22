module.exports=[(()=>{"use strict";return["[project]/app/redux/features/counter/counterSlice.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "decrement",
    ()=>decrement,
    "default",
    ()=>__TURBOPACK__default__export__,
    "increment",
    ()=>increment,
    "incrementByAmount",
    ()=>incrementByAmount
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
;
const initialState = {
    value: 0
};
const counterSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "counter",
    initialState,
    reducers: {
        increment: (state)=>{
            state.value += 1;
        },
        decrement: (state)=>{
            state.value -= 1;
        },
        incrementByAmount: (state, action)=>{
            state.value += action.payload;
        }
    }
});
const { increment, decrement, incrementByAmount } = counterSlice.actions;
const __TURBOPACK__default__export__ = counterSlice.reducer;
}),"[project]/app/redux/features/dashboardSlice.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "addUpcomingEvent",
    ()=>addUpcomingEvent,
    "default",
    ()=>__TURBOPACK__default__export__,
    "markAllNotificationsRead",
    ()=>markAllNotificationsRead,
    "markInquiryRead",
    ()=>markInquiryRead,
    "replyToInquiry",
    ()=>replyToInquiry,
    "selectDashboard",
    ()=>selectDashboard,
    "setDashboardSearch",
    ()=>setDashboardSearch,
    "setRevenueRange",
    ()=>setRevenueRange,
    "toggleDarkMode",
    ()=>toggleDarkMode,
    "updateBookingStatus",
    ()=>updateBookingStatus
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
;
const initialState = {
    darkMode: false,
    searchQuery: "",
    revenueRange: "7d",
    weeklyRevenue: [
        {
            label: "Mon",
            revenue: 6420,
            bookings: 11,
            inquiries: 19
        },
        {
            label: "Tue",
            revenue: 8150,
            bookings: 14,
            inquiries: 23
        },
        {
            label: "Wed",
            revenue: 7240,
            bookings: 12,
            inquiries: 18
        },
        {
            label: "Thu",
            revenue: 10480,
            bookings: 18,
            inquiries: 27
        },
        {
            label: "Fri",
            revenue: 9120,
            bookings: 16,
            inquiries: 25
        },
        {
            label: "Sat",
            revenue: 14680,
            bookings: 24,
            inquiries: 34,
            highlight: "obsidian"
        },
        {
            label: "Sun",
            revenue: 12190,
            bookings: 21,
            inquiries: 29,
            highlight: "lime"
        }
    ],
    monthlyRevenue: [
        {
            label: "Wk 1",
            revenue: 32400,
            bookings: 54,
            inquiries: 88
        },
        {
            label: "Wk 2",
            revenue: 38900,
            bookings: 63,
            inquiries: 104
        },
        {
            label: "Wk 3",
            revenue: 46200,
            bookings: 78,
            inquiries: 121,
            highlight: "obsidian"
        },
        {
            label: "Wk 4",
            revenue: 41850,
            bookings: 71,
            inquiries: 112,
            highlight: "lime"
        }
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
            source: "Blog Portal"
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
            source: "Direct"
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
            source: "Blog Portal"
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
            source: "Travel Agent"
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
            source: "Blog Portal"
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
            source: "Direct"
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
            source: "Walk-in"
        }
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
                    time: "09:40"
                },
                {
                    id: "m2",
                    sender: "guest",
                    text: "Can you confirm the riverside suite invoice and whether early check-in around 11 AM is possible?",
                    time: "09:42"
                }
            ]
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
                    time: "08:14"
                },
                {
                    id: "m4",
                    sender: "guest",
                    text: "Also, do you bundle skiing access or instructor passes with the stay?",
                    time: "08:15"
                }
            ]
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
                    time: "07:50"
                },
                {
                    id: "m6",
                    sender: "hotel",
                    text: "Thank you Siddharth! Our concierge is verifying couple & group spa slots and will confirm shortly.",
                    time: "08:02"
                }
            ]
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
                    time: "Yesterday"
                },
                {
                    id: "m8",
                    sender: "hotel",
                    text: "Yes, we have reserved connecting Doon Valley suites for your dates.",
                    time: "Yesterday"
                },
                {
                    id: "m9",
                    sender: "guest",
                    text: "Thanks for confirming the valley-view connecting rooms!",
                    time: "Yesterday"
                }
            ]
        }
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
            guests: "4 guests"
        },
        {
            id: "ev-2",
            title: "Check-in · Meera Nair (5 Guests)",
            hotelName: "Sterling Mussoorie",
            date: "2026-12-22",
            dayLabel: "Today",
            time: "03:30 PM",
            type: "Check-in",
            guests: "5 guests"
        },
        {
            id: "ev-3",
            title: "Check-out · 11 Scheduled Departures",
            hotelName: "All Partner Properties",
            date: "2026-12-23",
            dayLabel: "Tomorrow",
            time: "11:00 AM",
            type: "Check-out",
            guests: "11 rooms"
        },
        {
            id: "ev-4",
            title: "Invoice Due · INV_00075 & INV_00071",
            hotelName: "Span Resort / Welcomhotel",
            date: "2026-12-24",
            dayLabel: "Dec 24",
            time: "05:00 PM",
            type: "Invoice Due",
            guests: "$8,390 pending"
        },
        {
            id: "ev-5",
            title: "Winter Skiing Group Check-in",
            hotelName: "Blue Poppy Resort",
            date: "2026-12-25",
            dayLabel: "Dec 25",
            time: "01:00 PM",
            type: "Event",
            guests: "14 guests"
        },
        {
            id: "ev-6",
            title: "Himalayan Bonfire & Gala Dinner",
            hotelName: "Taj Theog Resort & Spa",
            date: "2026-12-26",
            dayLabel: "Dec 26",
            time: "07:30 PM",
            type: "Event",
            guests: "32 guests"
        }
    ],
    documents: [
        {
            id: "doc-1",
            title: "INV_00075 — Span Resort Group Stay",
            hotelName: "Span Resort & Spa",
            category: "Invoice",
            updatedAt: "22 Dec, 2026",
            size: "248 KB",
            status: "Pending Review"
        },
        {
            id: "doc-2",
            title: "Winter Skiing Guide — Blog Story Draft",
            hotelName: "Blue Poppy Resort",
            category: "Blog Draft",
            updatedAt: "21 Dec, 2026",
            size: "1.4 MB",
            status: "Draft"
        },
        {
            id: "doc-3",
            title: "2027 Partner Commission Agreement",
            hotelName: "Taj Theog Resort & Spa",
            category: "Agreement",
            updatedAt: "18 Dec, 2026",
            size: "820 KB",
            status: "Verified"
        },
        {
            id: "doc-4",
            title: "Fire Safety & Hospitality Compliance",
            hotelName: "Sterling Mussoorie",
            category: "Compliance",
            updatedAt: "15 Dec, 2026",
            size: "510 KB",
            status: "Verified"
        },
        {
            id: "doc-5",
            title: "Apple Orchard Season Editorial Copy",
            hotelName: "Welcomhotel Hamsa",
            category: "Blog Draft",
            updatedAt: "12 Dec, 2026",
            size: "690 KB",
            status: "Verified"
        }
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
            lastStay: "Taj Theog Resort & Spa"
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
            lastStay: "Span Resort & Spa"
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
            lastStay: "Sterling Mussoorie"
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
            lastStay: "Span Resort & Spa"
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
            lastStay: "Blue Poppy Resort"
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
            lastStay: "Blue Poppy Resort"
        }
    ],
    notifications: [
        {
            id: "n-1",
            title: "New inquiry for Span Resort & Spa",
            detail: "Aarav Mehta asked for early check-in on INV_00075.",
            time: "12m ago",
            read: false
        },
        {
            id: "n-2",
            title: "Booking confirmed — $4,200",
            detail: "Priya Sharma paid for Himalayan Panorama Villa.",
            time: "1h ago",
            read: false
        },
        {
            id: "n-3",
            title: "Blog draft uploaded",
            detail: "Blue Poppy Resort submitted Winter Skiing Guide.",
            time: "3h ago",
            read: true
        }
    ]
};
const dashboardSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "dashboard",
    initialState,
    reducers: {
        toggleDarkMode: (state)=>{
            state.darkMode = !state.darkMode;
        },
        setDashboardSearch: (state, action)=>{
            state.searchQuery = action.payload;
        },
        setRevenueRange: (state, action)=>{
            state.revenueRange = action.payload;
        },
        updateBookingStatus: (state, action)=>{
            const booking = state.bookings.find((b)=>b.id === action.payload.id);
            if (booking) {
                booking.status = action.payload.status;
            }
        },
        markInquiryRead: (state, action)=>{
            const inquiry = state.inquiries.find((i)=>i.id === action.payload);
            if (inquiry && inquiry.status === "Unread") {
                inquiry.status = "Pending";
            }
        },
        replyToInquiry: (state, action)=>{
            const inquiry = state.inquiries.find((i)=>i.id === action.payload.id);
            if (inquiry && action.payload.text.trim()) {
                inquiry.messages.push({
                    id: `msg-${Date.now()}`,
                    sender: "hotel",
                    text: action.payload.text.trim(),
                    time: "Just now"
                });
                inquiry.preview = action.payload.text.trim();
                inquiry.time = "Just now";
                inquiry.status = "Resolved";
            }
        },
        addUpcomingEvent: (state, action)=>{
            state.upcomingEvents.unshift({
                ...action.payload,
                id: `ev-${Date.now()}`
            });
        },
        markAllNotificationsRead: (state)=>{
            state.notifications.forEach((n)=>{
                n.read = true;
            });
        }
    }
});
const { toggleDarkMode, setDashboardSearch, setRevenueRange, updateBookingStatus, markInquiryRead, replyToInquiry, addUpcomingEvent, markAllNotificationsRead } = dashboardSlice.actions;
const selectDashboard = (state)=>state.dashboard;
const __TURBOPACK__default__export__ = dashboardSlice.reducer;
}),"[project]/app/redux/features/myFunction.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "INITIAL_PLACES_DATA",
    ()=>INITIAL_PLACES_DATA,
    "clearSelectedPlace",
    ()=>clearSelectedPlace,
    "default",
    ()=>__TURBOPACK__default__export__,
    "fetchBlogs",
    ()=>fetchBlogs,
    "loginUser",
    ()=>loginUser,
    "logoutUser",
    ()=>logoutUser,
    "selectActiveFilter",
    ()=>selectActiveFilter,
    "selectAllPlaces",
    ()=>selectAllPlaces,
    "selectAuth",
    ()=>selectAuth,
    "selectBlogsError",
    ()=>selectBlogsError,
    "selectBlogsLoading",
    ()=>selectBlogsLoading,
    "selectBlogsStatus",
    ()=>selectBlogsStatus,
    "selectPlace",
    ()=>selectPlace,
    "selectSearchQuery",
    ()=>selectSearchQuery,
    "selectSelectedPlace",
    ()=>selectSelectedPlace,
    "setActiveFilter",
    ()=>setActiveFilter,
    "setSearchQuery",
    ()=>setSearchQuery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
;
const INITIAL_PLACES_DATA = [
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
            address: "14 Mile, Badagran Bihal, PO Katrain, Manali, Himachal Pradesh 175129"
        },
        propertyType: "Resort",
        category: "Luxury Riverside Resort",
        description: "A luxury riverside resort surrounded by walnut orchards, pine forests and beautiful Himalayan mountain scenery.",
        highlights: [
            "Riverside accommodation",
            "Mountain views",
            "Nature walks",
            "Luxury hospitality"
        ],
        amenities: [
            "Free WiFi",
            "Restaurant",
            "Spa",
            "Parking",
            "Room service"
        ],
        blog: {
            title: "Experience Luxury and Nature at Span Resort Manali",
            excerpt: "Discover a peaceful Himalayan escape surrounded by forests, mountains and the beautiful Beas River.",
            content: "Explore the beauty of Manali while enjoying a relaxing stay at Span Resort & Spa. Experience riverside views, natural surroundings and memorable hospitality.",
            tags: [
                "Manali",
                "Luxury Resorts",
                "Himalayas",
                "Nature Retreat"
            ]
        },
        website: "https://www.spanresorts.com",
        image: "/blogs/blogOne.webp"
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
            address: "Theog, Shimla, Himachal Pradesh 171201"
        },
        propertyType: "Resort",
        category: "Luxury Mountain Resort",
        description: "A premium mountain resort offering a relaxing Himalayan experience with forest surroundings, panoramic mountain scenery and wellness facilities.",
        highlights: [
            "Himalayan mountain views",
            "Luxury accommodation",
            "Wellness experiences",
            "Mountain-inspired dining"
        ],
        amenities: [
            "Spa",
            "Restaurant",
            "Swimming pool",
            "WiFi",
            "Room service"
        ],
        blog: {
            title: "A Luxurious Himalayan Escape at Taj Theog",
            excerpt: "Enjoy the peaceful beauty of the mountains with premium hospitality and breathtaking landscapes.",
            content: "Theog offers a refreshing escape from busy city life. Experience the beauty of Himachal Pradesh with luxury accommodation, scenic surroundings and relaxing wellness experiences.",
            tags: [
                "Shimla",
                "Theog",
                "Luxury Stay",
                "Mountain Resort"
            ]
        },
        website: "https://www.tajhotels.com",
        image: "/blogs/blogthree.jpeg"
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
            address: "Auli Road, Near GMVN, Auli, Uttarakhand 246443"
        },
        propertyType: "Resort",
        category: "Boutique Mountain Resort",
        description: "A cozy mountain resort featuring cottage-style accommodation and scenic Himalayan surroundings, particularly attractive during the winter season.",
        highlights: [
            "Wooden cottage accommodation",
            "Snowfall experiences",
            "Mountain views",
            "Skiing access"
        ],
        amenities: [
            "Restaurant",
            "Room heaters",
            "Hot water",
            "Attached bathrooms",
            "Room service"
        ],
        blog: {
            title: "Discover the Snowy Beauty of Auli at Blue Poppy Resort",
            excerpt: "Experience the magic of snowfall, mountain landscapes and cozy cottage stays in Auli.",
            content: "Auli is one of India's beautiful winter destinations. Blue Poppy Resort provides a cozy base for travelers looking to explore snowy landscapes, mountain views and winter adventures.",
            tags: [
                "Auli",
                "Snowfall",
                "Skiing",
                "Uttarakhand"
            ]
        },
        website: null,
        image: "/blogs/blogtwo.webp"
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
            address: "Radha Bhawan Estate, Circular Road, Sher Garhi, Mussoorie, Uttarakhand 248179"
        },
        propertyType: "Resort",
        category: "Hillside Resort",
        description: "A hillside resort offering beautiful views of the Doon Valley, comfortable accommodation and a relaxing mountain holiday experience.",
        highlights: [
            "Doon Valley views",
            "Hillside accommodation",
            "Family holidays",
            "Mountain activities"
        ],
        amenities: [
            "Restaurant",
            "Spa",
            "WiFi",
            "Parking",
            "Indoor activities"
        ],
        blog: {
            title: "Explore the Queen of Hills with Sterling Mussoorie",
            excerpt: "Experience the charm of Mussoorie with scenic valley views and a relaxing mountain stay.",
            content: "Mussoorie is famous for its beautiful mountain scenery, pleasant weather and colonial charm. Enjoy a memorable holiday while discovering its natural beauty and local attractions.",
            tags: [
                "Mussoorie",
                "Hill Stations",
                "Family Travel",
                "Uttarakhand"
            ]
        },
        website: "https://www.sterlingholidays.com",
        image: "/blogs/blogfour.webp"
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
            address: "Manali, Himachal Pradesh, India"
        },
        propertyType: "Hotel",
        category: "Luxury Mountain Hotel",
        description: "A luxury mountain getaway surrounded by apple orchards, offering comfortable accommodation and access to the natural beauty of the Greater Himalayas.",
        highlights: [
            "Mountain surroundings",
            "Apple orchards",
            "Luxury accommodation",
            "Adventure activities"
        ],
        amenities: [
            "Restaurant",
            "WiFi",
            "Central heating",
            "Room service",
            "Parking"
        ],
        blog: {
            title: "Experience the Greater Himalayas at Welcomhotel Hamsa",
            excerpt: "Discover a luxurious mountain escape surrounded by apple orchards and spectacular Himalayan scenery.",
            content: "Manali is a destination where adventure meets relaxation. Enjoy a memorable mountain holiday with beautiful surroundings, comfortable accommodation and opportunities to explore the Greater Himalayas.",
            tags: [
                "Manali",
                "Luxury Hotels",
                "Himalayan Travel",
                "Adventure"
            ]
        },
        website: "https://www.itchotels.com",
        image: "/blogs/blogOne.webp"
    }
];
const initialState = {
    places: INITIAL_PLACES_DATA,
    status: "idle",
    loading: false,
    error: null,
    selectedPlace: null,
    activeFilter: "All",
    searchQuery: "",
    auth: {
        isAuthenticated: false,
        email: null
    }
};
const fetchBlogs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])("blogs/fetchBlogs", async (options, { rejectWithValue })=>{
    try {
        // Brief simulated latency so the UI displays the pending loading state
        await new Promise((resolve)=>setTimeout(resolve, 400));
        if (options?.simulateError) {
            throw new Error("Unable to load hotel stories right now. Please try again.");
        }
        return INITIAL_PLACES_DATA;
    } catch (error) {
        const message = error instanceof Error ? error.message : "Something went wrong while fetching hotel blogs.";
        return rejectWithValue(message);
    }
});
const myFunctionSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: "blogs",
    initialState,
    reducers: {
        selectPlace: (state, action)=>{
            state.selectedPlace = action.payload;
        },
        clearSelectedPlace: (state)=>{
            state.selectedPlace = null;
        },
        setActiveFilter: (state, action)=>{
            state.activeFilter = action.payload;
        },
        setSearchQuery: (state, action)=>{
            state.searchQuery = action.payload;
        },
        loginUser: (state, action)=>{
            state.auth.isAuthenticated = true;
            state.auth.email = action.payload.email;
        },
        logoutUser: (state)=>{
            state.auth.isAuthenticated = false;
            state.auth.email = null;
        }
    },
    extraReducers: (builder)=>{
        builder.addCase(fetchBlogs.pending, (state)=>{
            state.status = "pending";
            state.loading = true;
            state.error = null;
        }).addCase(fetchBlogs.fulfilled, (state, action)=>{
            state.status = "fulfilled";
            state.loading = false;
            state.places = action.payload;
            state.error = null;
        }).addCase(fetchBlogs.rejected, (state, action)=>{
            state.status = "rejected";
            state.loading = false;
            state.error = action.payload ?? action.error.message ?? "Failed to load hotel blogs.";
        });
    }
});
const { selectPlace, clearSelectedPlace, setActiveFilter, setSearchQuery, loginUser, logoutUser } = myFunctionSlice.actions;
const selectAllPlaces = (state)=>state.blogs.places;
const selectBlogsStatus = (state)=>state.blogs.status;
const selectBlogsLoading = (state)=>state.blogs.loading;
const selectBlogsError = (state)=>state.blogs.error;
const selectSelectedPlace = (state)=>state.blogs.selectedPlace;
const selectActiveFilter = (state)=>state.blogs.activeFilter;
const selectSearchQuery = (state)=>state.blogs.searchQuery;
const selectAuth = (state)=>state.blogs.auth;
const __TURBOPACK__default__export__ = myFunctionSlice.reducer;
}),"[project]/app/redux/provider.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ReduxProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$redux$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/redux/store.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
function ReduxProvider({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Provider"], {
        store: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$redux$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["store"],
        children: children
    }, void 0, false, {
        fileName: "[project]/app/redux/provider.tsx",
        lineNumber: 11,
        columnNumber: 12
    }, this);
}
}),"[project]/app/redux/store.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "store",
    ()=>store
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$redux$2f$features$2f$counter$2f$counterSlice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/redux/features/counter/counterSlice.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$redux$2f$features$2f$myFunction$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/redux/features/myFunction.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$redux$2f$features$2f$dashboardSlice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/redux/features/dashboardSlice.ts [app-ssr] (ecmascript)");
;
;
;
;
const store = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["configureStore"])({
    reducer: {
        counter: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$redux$2f$features$2f$counter$2f$counterSlice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
        blogs: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$redux$2f$features$2f$myFunction$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
        dashboard: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$redux$2f$features$2f$dashboardSlice$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
    }
});
})]})(),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__19yquwc_h39ce._.js.map