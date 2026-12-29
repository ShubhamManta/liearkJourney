"use client";

import { FormEvent, useState } from "react";
import { useAppDispatch } from "@/redux/hooks";
import {
  CrmHotelTier,
  addCityHotels,
  addDestination,
  addLibraryDay,
} from "@/redux/features/myFunction";
import { useToast } from "@/components/ToastProvider";
import CrmModal from "./CrmModal";

export function NewDestinationModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [active, setActive] = useState(true);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) return;
    dispatch(
      addDestination({
        name: name.trim(),
        description:
          description.trim() ||
          `Curated prebuilt itineraries and resorts for ${name.trim()}.`,
        packageCount: 1,
        coverImage: coverImage.trim() || undefined,
        active,
      })
    );
    showToast(`Added destination ${name.trim()}`, "success");
    setName("");
    setDescription("");
    setCoverImage("");
    setActive(true);
    onClose();
  };

  return (
    <CrmModal
      isOpen={isOpen}
      onClose={onClose}
      title="New destination"
      subtitle="A destination groups your prebuilt packages, e.g. Himachal, Kashmir, Goa. Staff pick it on every lead."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#334155]">
            Name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Himachal"
            className="h-11 w-full rounded-xl border border-[#2563eb]/60 px-3.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#2563eb] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#334155]">
            Description
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe packages included in this destination..."
            className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#2563eb] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#334155]">
            Cover image
          </label>
          <input
            type="text"
            value={coverImage}
            onChange={(e) => setCoverImage(e.target.value)}
            placeholder="Optional filename or URL (e.g. himachal-cover.jpg)"
            className="h-10 w-full rounded-xl border border-[#cbd5e1] px-3.5 text-xs text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#2563eb] focus:outline-none"
          />
          <p className="mt-1 text-[11px] text-[#64748b]">
            Optional. Shown on the destination and shared quotes.
          </p>
        </div>

        <label className="flex cursor-pointer items-center gap-3 pt-1">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
            className="h-4 w-4 rounded accent-[#2563eb]"
          />
          <span className="text-xs font-bold text-[#0f172a]">
            Active (staff can pick it)
          </span>
        </label>

        <div className="flex justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="h-10 cursor-pointer rounded-xl border border-[#cbd5e1] px-4 text-xs font-bold text-[#334155]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="h-10 cursor-pointer rounded-xl bg-[#2563eb] px-5 text-xs font-bold text-white hover:bg-[#1d4ed8]"
          >
            Save
          </button>
        </div>
      </form>
    </CrmModal>
  );
}

export function NewDayModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [city, setCity] = useState("Shimla");
  const [mealPlan, setMealPlan] = useState("Breakfast & Dinner");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch(
      addLibraryDay({
        title: title.trim(),
        description:
          description.trim() || `Guided sightseeing itinerary in ${city}.`,
        city: city.trim() || "Shimla",
        mealPlan: mealPlan.trim() || "Dinner",
        inPackages: 0,
        ready: true,
      })
    );
    showToast("Added library day!", "success");
    setTitle("");
    setDescription("");
    onClose();
  };

  return (
    <CrmModal isOpen={isOpen} onClose={onClose} title="New day">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#334155]">
            Day title <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Kufri & Naldehra excursion"
            className="h-11 w-full rounded-xl border border-[#cbd5e1] px-3.5 text-sm focus:border-[#2563eb] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#334155]">
            Description
          </label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What spots and experiences are covered?"
            className="w-full rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-sm focus:border-[#2563eb] focus:outline-none"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#334155]">
              City
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="h-10 w-full rounded-xl border border-[#cbd5e1] px-3 text-sm focus:border-[#2563eb] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#334155]">
              Meal plan
            </label>
            <input
              type="text"
              value={mealPlan}
              onChange={(e) => setMealPlan(e.target.value)}
              className="h-10 w-full rounded-xl border border-[#cbd5e1] px-3 text-sm focus:border-[#2563eb] focus:outline-none"
            />
          </div>
        </div>
        <div className="flex justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="h-10 cursor-pointer rounded-xl border border-[#cbd5e1] px-4 text-xs font-bold text-[#334155]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="h-10 cursor-pointer rounded-xl bg-[#2563eb] px-5 text-xs font-bold text-white hover:bg-[#1d4ed8]"
          >
            Save day
          </button>
        </div>
      </form>
    </CrmModal>
  );
}

export function NewCityModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();

  const [city, setCity] = useState("");
  const [deluxe, setDeluxe] = useState("");
  const [superDeluxe, setSuperDeluxe] = useState("");
  const [luxury, setLuxury] = useState("");
  const [premium, setPremium] = useState("");
  const [onDemand, setOnDemand] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!city.trim()) return;
    const tiers: CrmHotelTier[] = [
      { tier: "Deluxe", hotelName: deluxe.trim() || "TBD" },
      { tier: "Super Deluxe", hotelName: superDeluxe.trim() || "TBD" },
      { tier: "Luxury", hotelName: luxury.trim() || "TBD" },
      { tier: "Premium", hotelName: premium.trim() || "TBD" },
      { tier: "On Demand", hotelName: onDemand.trim() || "TBD" },
    ];
    dispatch(
      addCityHotels({
        city: city.trim(),
        libraryDays: 1,
        tiers,
        active: true,
      })
    );
    showToast(`Added city ${city.trim()}`, "success");
    setCity("");
    setDeluxe("");
    setSuperDeluxe("");
    setLuxury("");
    setPremium("");
    setOnDemand("");
    onClose();
  };

  return (
    <CrmModal isOpen={isOpen} onClose={onClose} title="New city & hotel tiers">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-bold text-[#334155]">
            City name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Kasol"
            className="h-10 w-full rounded-xl border border-[#cbd5e1] px-3 text-sm focus:border-[#2563eb] focus:outline-none"
          />
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <input
            type="text"
            value={deluxe}
            onChange={(e) => setDeluxe(e.target.value)}
            placeholder="Deluxe hotel"
            className="h-10 rounded-xl border border-[#cbd5e1] px-3 text-xs"
          />
          <input
            type="text"
            value={superDeluxe}
            onChange={(e) => setSuperDeluxe(e.target.value)}
            placeholder="Super Deluxe hotel"
            className="h-10 rounded-xl border border-[#cbd5e1] px-3 text-xs"
          />
          <input
            type="text"
            value={luxury}
            onChange={(e) => setLuxury(e.target.value)}
            placeholder="Luxury hotel"
            className="h-10 rounded-xl border border-[#cbd5e1] px-3 text-xs"
          />
          <input
            type="text"
            value={premium}
            onChange={(e) => setPremium(e.target.value)}
            placeholder="Premium hotel"
            className="h-10 rounded-xl border border-[#cbd5e1] px-3 text-xs"
          />
          <input
            type="text"
            value={onDemand}
            onChange={(e) => setOnDemand(e.target.value)}
            placeholder="On Demand hotel"
            className="h-10 rounded-xl border border-[#cbd5e1] px-3 text-xs sm:col-span-2"
          />
        </div>
        <div className="flex justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="h-10 cursor-pointer rounded-xl border border-[#cbd5e1] px-4 text-xs font-bold text-[#334155]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="h-10 cursor-pointer rounded-xl bg-[#2563eb] px-5 text-xs font-bold text-white hover:bg-[#1d4ed8]"
          >
            Save city
          </button>
        </div>
      </form>
    </CrmModal>
  );
}
