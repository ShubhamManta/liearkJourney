"use client";

import { FormEvent, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  CONTACT_SOURCES,
  ContactQuality,
  addContact,
  selectCrmTeamMembers,
} from "@/redux/features/myFunction";
import { useToast } from "@/components/ToastProvider";
import CrmModal from "./CrmModal";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QUALITIES: ContactQuality[] = ["Hot", "Warm", "Cold"];

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const teamMembers = useAppSelector(selectCrmTeamMembers).slice(0, 3);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("");
  const [quality, setQuality] = useState<ContactQuality>("Hot");
  const [source, setSource] = useState("WhatsApp");
  const [assignedTo, setAssignedTo] = useState(teamMembers[0] ?? "Shubham");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Full name and mobile number are required.");
      return;
    }

    const formattedPhone = phone.trim().startsWith("+91")
      ? phone.trim()
      : `+91 ${phone.trim()}`;

    dispatch(
      addContact({
        name: name.trim(),
        phone: formattedPhone,
        destination: destination.trim(),
        quality,
        status: "Open",
        source,
        assignedTo,
        hasScheduledCall: false,
      })
    );
    showToast("Verified contact saved!", "success");
    setName("");
    setPhone("");
    setDestination("");
    setQuality("Hot");
    setSource("WhatsApp");
    setError(null);
    onClose();
  };

  return (
    <CrmModal isOpen={isOpen} onClose={onClose} title="Add verified contact">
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
            placeholder="e.g. Rohan Malhotra"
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
              placeholder="9811477290"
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
            placeholder="e.g. Kashmir Valley"
            className="h-11 w-full rounded-xl border border-[#cbd5e1] px-3.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/15 focus:outline-none"
          />
        </div>

        <div>
          <span className="mb-2 block text-xs font-bold text-[#334155]">
            Quality
          </span>
          <div className="flex flex-wrap gap-2">
            {QUALITIES.map((q) => {
              const active = quality === q;
              const style = active
                ? q === "Hot"
                  ? "border-rose-500 bg-rose-50 text-rose-700"
                  : q === "Warm"
                    ? "border-amber-500 bg-amber-50 text-amber-700"
                    : "border-sky-500 bg-sky-50 text-sky-700"
                : "border-[#cbd5e1] bg-white text-[#475569]";
              return (
                <button
                  key={q}
                  type="button"
                  onClick={() => setQuality(q)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${style}`}
                >
                  {q}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="mb-2 block text-xs font-bold text-[#334155]">
            Source
          </span>
          <div className="flex flex-wrap gap-2">
            {CONTACT_SOURCES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSource(item)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  source === item
                    ? "border-[#2563eb] bg-[#eff6ff] text-[#1d4ed8]"
                    : "border-[#cbd5e1] bg-white text-[#475569]"
                }`}
              >
                {item}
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
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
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
            Save contact
          </button>
        </div>
      </form>
    </CrmModal>
  );
}
