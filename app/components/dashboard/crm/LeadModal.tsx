"use client";

import { FormEvent, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  LEAD_SOURCES,
  addLead,
  selectCrmTeamMembers,
} from "@/redux/features/myFunction";
import { useToast } from "@/components/ToastProvider";
import CrmModal from "./CrmModal";

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LeadModal({ isOpen, onClose }: LeadModalProps) {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const teamMembers = useAppSelector(selectCrmTeamMembers);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("");
  const [source, setSource] = useState("Direct");
  const [assignedTo, setAssignedTo] = useState(teamMembers[0] ?? "Shubham");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Full name is required.");
      return;
    }
    if (!phone.trim()) {
      setError("Mobile number is required.");
      return;
    }

    const formattedPhone = phone.trim().startsWith("+91")
      ? phone.trim()
      : `+91 ${phone.trim()}`;

    dispatch(
      addLead({
        name: name.trim(),
        phone: formattedPhone,
        destination: destination.trim(),
        source,
        assignedTo,
        status: "Open",
        hasScheduledCall: false,
      })
    );
    showToast("New lead saved!", "success");
    setName("");
    setPhone("");
    setDestination("");
    setSource("Direct");
    setError(null);
    onClose();
  };

  return (
    <CrmModal isOpen={isOpen} onClose={onClose} title="Add new lead">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
            {error}
          </p>
        )}

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#334155]">
            Full name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ravi Kumar"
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
              placeholder="9090909090"
              className="h-full w-full pr-3.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#334155]">
            Destination
          </label>
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g. Kerala Backwaters"
            className="h-11 w-full rounded-xl border border-[#cbd5e1] px-3.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/15 focus:outline-none"
          />
        </div>

        <div>
          <span className="mb-2 block text-xs font-bold text-[#334155]">
            Source
          </span>
          <div className="flex flex-wrap gap-2">
            {LEAD_SOURCES.map((item) => {
              const active = source === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSource(item)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "border-[#2563eb] bg-[#eff6ff] text-[#1d4ed8]"
                      : "border-[#cbd5e1] bg-white text-[#475569] hover:border-[#94a3b8]"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="mb-2 block text-xs font-bold text-[#334155]">
            Assign to
          </span>
          <div className="flex flex-wrap gap-2">
            {teamMembers.map((member) => {
              const active = assignedTo === member;
              return (
                <button
                  key={member}
                  type="button"
                  onClick={() => setAssignedTo(member)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "border-[#059669] bg-[#ecfdf5] text-[#047857]"
                      : "border-[#cbd5e1] bg-white text-[#475569] hover:border-[#94a3b8]"
                  }`}
                >
                  {member}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="h-11 cursor-pointer rounded-xl border border-[#cbd5e1] bg-white text-sm font-bold text-[#334155] transition-colors hover:bg-[#f8fafc]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="h-11 cursor-pointer rounded-xl bg-[#2563eb] text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1d4ed8]"
          >
            Save lead
          </button>
        </div>
      </form>
    </CrmModal>
  );
}
