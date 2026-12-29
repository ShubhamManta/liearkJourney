"use client";

import { FormEvent, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  CallBucket,
  addCall,
  selectCrmTeamMembers,
} from "@/redux/features/myFunction";
import { useToast } from "@/components/ToastProvider";
import CrmModal from "./CrmModal";

interface CallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BUCKETS: CallBucket[] = ["Overdue", "Today", "Upcoming"];

export default function CallModal({ isOpen, onClose }: CallModalProps) {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const teamMembers = useAppSelector(selectCrmTeamMembers).slice(0, 3);

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [packageName, setPackageName] = useState("");
  const [time, setTime] = useState("11:30 AM");
  const [bucket, setBucket] = useState<CallBucket>("Today");
  const [assignedTo, setAssignedTo] = useState(teamMembers[0] ?? "Shubham");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) {
      setError("Customer name and mobile number are required.");
      return;
    }

    const formattedPhone = phone.trim().startsWith("+91")
      ? phone.trim()
      : `+91 ${phone.trim()}`;

    dispatch(
      addCall({
        customerName: customerName.trim(),
        phone: formattedPhone,
        packageName: packageName.trim() || "Custom Trip",
        time: time.trim() || "11:30 AM",
        bucket,
        assignedTo,
        notes: notes.trim() || "Follow-up call scheduled",
      })
    );
    showToast("Call scheduled!", "success");
    setCustomerName("");
    setPhone("");
    setPackageName("");
    setNotes("");
    setError(null);
    onClose();
  };

  return (
    <CrmModal isOpen={isOpen} onClose={onClose} title="Schedule call">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
            {error}
          </p>
        )}

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#334155]">
            Customer name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="e.g. Ananya Verma"
            className="h-11 w-full rounded-xl border border-[#cbd5e1] px-3.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/15 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#334155]">
            Mobile number <span className="text-rose-500">*</span>
          </label>
          <div className="flex h-11 items-center overflow-hidden rounded-xl border border-[#cbd5e1] focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/15">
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

        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-2">
            <label className="mb-1.5 block text-xs font-bold text-[#334155]">
              Package / Trip
            </label>
            <input
              type="text"
              value={packageName}
              onChange={(e) => setPackageName(e.target.value)}
              placeholder="Kerala 5N/6D"
              className="h-11 w-full rounded-xl border border-[#cbd5e1] px-3.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#2563eb] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#334155]">
              Time
            </label>
            <input
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#cbd5e1] px-3 text-sm text-[#0f172a] focus:border-[#2563eb] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <span className="mb-2 block text-xs font-bold text-[#334155]">
            Schedule bucket
          </span>
          <div className="flex flex-wrap gap-2">
            {BUCKETS.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBucket(b)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold ${
                  bucket === b
                    ? "border-[#2563eb] bg-[#eff6ff] text-[#1d4ed8]"
                    : "border-[#cbd5e1] bg-white text-[#475569]"
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="mb-2 block text-xs font-bold text-[#334155]">
            Assign to
          </span>
          <div className="flex flex-wrap gap-2">
            {teamMembers.map((member) => (
              <button
                key={member}
                type="button"
                onClick={() => setAssignedTo(member)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold ${
                  assignedTo === member
                    ? "border-[#059669] bg-[#ecfdf5] text-[#047857]"
                    : "border-[#cbd5e1] bg-white text-[#475569]"
                }`}
              >
                {member}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#334155]">
            Call notes
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Optional agenda or quote follow-up"
            className="h-11 w-full rounded-xl border border-[#cbd5e1] px-3.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#2563eb] focus:outline-none"
          />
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
            Save call
          </button>
        </div>
      </form>
    </CrmModal>
  );
}
