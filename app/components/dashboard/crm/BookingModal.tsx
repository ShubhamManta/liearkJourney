"use client";

import { FormEvent, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  SAVED_TOUR_PACKAGES,
  addCrmBooking,
  selectCrmDestinations,
  selectCrmTeamMembers,
} from "@/redux/features/myFunction";
import { useToast } from "@/components/ToastProvider";
import CrmModal from "./CrmModal";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const destinations = useAppSelector(selectCrmDestinations);
  const teamMembers = useAppSelector(selectCrmTeamMembers);

  const packageOptions = Array.from(
    new Set([
      ...SAVED_TOUR_PACKAGES,
      ...destinations.map((d) => `${d.name} Special · 4N/5D`),
    ])
  );

  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [packageName, setPackageName] = useState("");
  const [travelDates, setTravelDates] = useState("22 Dec – 26 Dec 2026");
  const [guests, setGuests] = useState("2 Adults");
  const [total, setTotal] = useState("48000");
  const [received, setReceived] = useState("24000");
  const [handledBy, setHandledBy] = useState(teamMembers[0] ?? "Shubham");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!guestName.trim() || !phone.trim() || !packageName) {
      setError("Guest name, mobile number, and tour package are required.");
      return;
    }

    const totalNum = Math.max(0, Number(total) || 0);
    const receivedNum = Math.min(totalNum, Math.max(0, Number(received) || 0));
    const formattedPhone = phone.trim().startsWith("+91")
      ? phone.trim()
      : `+91 ${phone.trim()}`;

    dispatch(
      addCrmBooking({
        guestName: guestName.trim(),
        phone: formattedPhone,
        packageName,
        travelDates: travelDates.trim() || "TBD",
        guests: guests.trim() || "2 Adults",
        total: totalNum,
        received: receivedNum,
        handledBy,
        status: "Upcoming",
      })
    );
    showToast("Booking confirmed!", "success");
    setGuestName("");
    setPhone("");
    setPackageName("");
    setError(null);
    onClose();
  };

  return (
    <CrmModal isOpen={isOpen} onClose={onClose} title="New booking">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
            {error}
          </p>
        )}

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#334155]">
            Guest name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="e.g. Ananya Verma"
            className="h-11 w-full rounded-xl border border-[#cbd5e1] px-3.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#2563eb] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#334155]">
            Mobile number <span className="text-rose-500">*</span>
          </label>
          <div className="flex h-11 items-center overflow-hidden rounded-xl border border-[#cbd5e1] focus-within:border-[#2563eb]">
            <span className="px-3 text-sm font-bold text-[#0f172a]">+91</span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="9820144510"
              className="h-full w-full pr-3.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-xs font-bold text-[#334155]">
              Tour package <span className="text-rose-500">*</span>
            </label>
            <button
              type="button"
              onClick={() =>
                showToast(`Synced ${packageOptions.length} saved packages.`, "info")
              }
              className="cursor-pointer text-[11px] font-bold text-[#2563eb] hover:underline"
            >
              ↻ Fetch saved ({packageOptions.length})
            </button>
          </div>
          <select
            value={packageName}
            onChange={(e) => setPackageName(e.target.value)}
            className="h-11 w-full rounded-xl border border-[#cbd5e1] bg-white px-3.5 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
          >
            <option value="">Select a package from saved Packages</option>
            {packageOptions.map((pkg) => (
              <option key={pkg} value={pkg}>
                {pkg}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-2">
            <label className="mb-1.5 block text-xs font-bold text-[#334155]">
              Travel dates
            </label>
            <input
              type="text"
              value={travelDates}
              onChange={(e) => setTravelDates(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#cbd5e1] px-3.5 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#334155]">
              Guests
            </label>
            <input
              type="text"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#cbd5e1] px-3 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#334155]">
              Total (₹) <span className="text-rose-500">*</span>
            </label>
            <input
              type="number"
              min={0}
              value={total}
              onChange={(e) => setTotal(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#cbd5e1] px-3.5 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#334155]">
              Received (₹)
            </label>
            <input
              type="number"
              min={0}
              value={received}
              onChange={(e) => setReceived(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#cbd5e1] px-3.5 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <span className="mb-2 block text-xs font-bold text-[#334155]">
            Handled by
          </span>
          <div className="flex flex-wrap gap-2">
            {teamMembers.map((member) => (
              <button
                key={member}
                type="button"
                onClick={() => setHandledBy(member)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                  handledBy === member
                    ? "border-[#059669] bg-[#ecfdf5] text-[#047857]"
                    : "border-[#cbd5e1] bg-white text-[#475569]"
                }`}
              >
                {member}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="h-11 cursor-pointer rounded-xl border border-[#cbd5e1] bg-white text-sm font-bold text-[#334155] hover:bg-[#f8fafc]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="h-11 cursor-pointer rounded-xl bg-[#2563eb] text-sm font-bold text-white shadow-sm hover:bg-[#1d4ed8]"
          >
            Confirm booking
          </button>
        </div>
      </form>
    </CrmModal>
  );
}
