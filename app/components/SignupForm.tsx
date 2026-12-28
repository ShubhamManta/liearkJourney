"use client";

import { FormEvent, KeyboardEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  SignupPayload,
  resetSignupState,
  selectSignupError,
  selectSignupLoading,
  submitSignup,
} from "@/redux/features/myFunction";
import { useToast } from "@/components/ToastProvider";

const SUGGESTED_AMENITIES = [
  "WiFi",
  "Pool",
  "Spa",
  "Breakfast",
  "Parking",
  "Restaurant",
  "Gym",
  "Room Service",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UPPERCASE_REGEX = /[A-Z]/;
const SPECIAL_CHAR_REGEX = /[^A-Za-z0-9\s]/;

function isValidHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export default function SignupForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const isSubmitting = useAppSelector(selectSignupLoading);
  const signupError = useAppSelector(selectSignupError);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [starRating, setStarRating] = useState(5);
  const [pricePerNight, setPricePerNight] = useState("");
  const [totalRooms, setTotalRooms] = useState("");
  const [amenities, setAmenities] = useState<string[]>([]);
  const [customAmenity, setCustomAmenity] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const hasMinLength = password.length >= 6;
  const hasUppercase = UPPERCASE_REGEX.test(password);
  const hasSpecialChar = SPECIAL_CHAR_REGEX.test(password);

  const toggleAmenity = (amenity: string) => {
    setAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((item) => item !== amenity)
        : [...prev, amenity]
    );
  };

  const addCustomAmenity = () => {
    const trimmed = customAmenity.trim();
    if (!trimmed) return;
    const exists = amenities.some(
      (item) => item.toLowerCase() === trimmed.toLowerCase()
    );
    if (!exists) {
      setAmenities((prev) => [...prev, trimmed]);
    }
    setCustomAmenity("");
  };

  const handleAmenityKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addCustomAmenity();
    }
  };

  const customAddedAmenities = amenities.filter(
    (item) => !SUGGESTED_AMENITIES.includes(item)
  );

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    const trimmedName = name.trim();
    const trimmedDescription = description.trim();
    const trimmedAddress = address.trim();
    const trimmedCity = city.trim();
    const trimmedCountry = country.trim();
    const trimmedImageUrl = imageUrl.trim();
    const parsedPrice = Number(pricePerNight);
    const parsedRooms = Number(totalRooms);

    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    const passwordErrors: string[] = [];
    if (!hasMinLength) passwordErrors.push("at least 6 characters");
    if (!hasUppercase) passwordErrors.push("one uppercase letter");
    if (!hasSpecialChar) passwordErrors.push("one special character");
    if (passwordErrors.length > 0) {
      setError(`Password must contain ${passwordErrors.join(", ")}.`);
      return;
    }

    if (!trimmedName) {
      setError("Please enter the property name.");
      return;
    }
    if (!trimmedDescription) {
      setError("Please enter a short description.");
      return;
    }
    if (!trimmedAddress) {
      setError("Please enter the property address.");
      return;
    }
    if (!trimmedCity) {
      setError("Please enter a city.");
      return;
    }
    if (!trimmedCountry) {
      setError("Please enter a country.");
      return;
    }
    if (starRating < 1 || starRating > 5) {
      setError("Star rating must be between 1 and 5.");
      return;
    }
    if (!pricePerNight || !Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setError("Please enter a valid price per night greater than 0.");
      return;
    }
    if (!totalRooms || !Number.isInteger(parsedRooms) || parsedRooms < 1) {
      setError("Please enter a valid whole number of rooms (at least 1).");
      return;
    }
    if (amenities.length === 0) {
      setError("Please select or add at least one amenity.");
      return;
    }
    if (!trimmedImageUrl || !isValidHttpUrl(trimmedImageUrl)) {
      setError("Please enter a valid image URL starting with http:// or https://.");
      return;
    }

    const payload: SignupPayload = {
      email: trimmedEmail,
      password,
      name: trimmedName,
      description: trimmedDescription,
      address: trimmedAddress,
      city: trimmedCity,
      country: trimmedCountry,
      starRating,
      pricePerNight: parsedPrice,
      totalRooms: parsedRooms,
      amenities,
      imageUrl: trimmedImageUrl,
      isActive,
    };

    try {
      const response = await dispatch(submitSignup(payload)).unwrap();
      if (response) {
        const successMessage =
          typeof response === "object" &&
          response !== null &&
          "message" in response &&
          typeof response.message === "string"
            ? response.message
            : "Hotel registered successfully! Please sign in.";
        showToast(successMessage, "success");
        dispatch(resetSignupState());
        router.push("/login");
      }
    } catch (err) {
      const errorMessage =
        typeof err === "string"
          ? err
          : "Failed to submit signup form. Please try again.";
      setError(errorMessage);
      showToast(errorMessage, "error");
    }
  };

  const displayedError = error ?? signupError;

  return (
    <div className="grid min-h-screen bg-[#faf9f6] lg:grid-cols-12">
      {/* Left Editorial Photography Column */}
      <div className="relative hidden overflow-hidden bg-[#171614] lg:col-span-5 lg:block">
        <div className="sticky top-0 flex h-screen flex-col justify-between p-12">
          <Image
            src="/blogs/blogOne.webp"
            alt="Luxury riverside Himalayan resort surrounded by pine forests"
            fill
            priority
            sizes="42vw"
            className="object-cover opacity-75"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171614]/85 via-[#171614]/35 to-[#171614]/45" />

          <Link
            href="/"
            className="relative z-10 inline-flex w-fit items-center gap-2.5 text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
              </svg>
            </span>
            <span className="font-serif text-xl font-medium">LieArkJourney</span>
          </Link>

          <div className="relative z-10 max-w-md text-white">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-white/75 uppercase">
              Join the Collection
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-tight font-medium">
              Register your stay and welcome new travelers.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              Share your hotel&apos;s location, rooms, nightly pricing, and
              signature amenities to get listed on LieArkJourney.
            </p>
          </div>
        </div>
      </div>

      {/* Right Signup Form Column */}
      <div className="flex flex-col justify-between px-6 py-8 sm:px-12 lg:col-span-7 lg:px-16 lg:py-12">
        <div className="flex items-center justify-between">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#5e5a54] transition-colors hover:text-[#1b4332]"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            Back to Login
          </Link>

          <span className="font-serif text-lg font-medium text-[#171614] lg:hidden">
            LieArkJourney
          </span>
        </div>

        <div className="mx-auto my-10 w-full max-w-xl">
          <div className="mb-8">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9a5b25] uppercase">
              Create Account
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#171614]">
              Register with LieArkJourney
            </h1>
            <p className="mt-2 text-sm text-[#5e5a54]">
              Provide your account credentials, hotel details, capacity,
              amenities, and listing status below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {displayedError && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {displayedError}
              </div>
            )}

            {/* Email */}
            <div>
              <label
                htmlFor="signup-email"
                className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
              >
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                id="signup-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                aria-required="true"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@hotelname.com"
                className="h-12 w-full rounded-xl border border-[#dfd9ce] bg-white px-4 text-sm text-[#171614] placeholder:text-[#9c958a] transition-colors focus:border-[#1b4332] focus:ring-2 focus:ring-[#1b4332]/15 focus:outline-none"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="signup-password"
                className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
              >
                Password <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <input
                  id="signup-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  aria-required="true"
                  aria-describedby="signup-password-rules"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
                  className="h-12 w-full rounded-xl border border-[#dfd9ce] bg-white pr-12 pl-4 text-sm text-[#171614] placeholder:text-[#9c958a] transition-colors focus:border-[#1b4332] focus:ring-2 focus:ring-[#1b4332]/15 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-md p-1.5 text-[#787269] hover:text-[#171614]"
                >
                  {showPassword ? (
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
              <ul
                id="signup-password-rules"
                className="mt-2.5 space-y-1 text-xs"
              >
                {[
                  { met: hasMinLength, label: "At least 6 characters" },
                  {
                    met: hasUppercase,
                    label: "At least one uppercase letter (A-Z)",
                  },
                  {
                    met: hasSpecialChar,
                    label: "At least one special character (e.g. !@#$%^&*)",
                  },
                ].map((rule) => (
                  <li
                    key={rule.label}
                    className={`flex items-center gap-1.5 transition-colors ${
                      rule.met ? "text-[#1b4332]" : "text-[#787269]"
                    }`}
                  >
                    <svg
                      className="h-3.5 w-3.5 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {rule.met ? (
                        <path d="M20 6 9 17l-5-5" />
                      ) : (
                        <circle cx="12" cy="12" r="4" />
                      )}
                    </svg>
                    <span>{rule.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Name */}
            <div>
              <label
                htmlFor="signup-name"
                className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
              >
                Hotel Name <span className="text-red-600">*</span>
              </label>
              <input
                id="signup-name"
                name="name"
                type="text"
                autoComplete="organization"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="The Grand Meridian"
                className="h-12 w-full rounded-xl border border-[#dfd9ce] bg-white px-4 text-sm text-[#171614] placeholder:text-[#9c958a] transition-colors focus:border-[#1b4332] focus:ring-2 focus:ring-[#1b4332]/15 focus:outline-none"
              />
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="signup-description"
                className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
              >
                Description <span className="text-red-600">*</span>
              </label>
              <textarea
                id="signup-description"
                name="description"
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Boutique city-center hotel with rooftop pool."
                className="w-full resize-y rounded-xl border border-[#dfd9ce] bg-white px-4 py-3 text-sm text-[#171614] placeholder:text-[#9c958a] transition-colors focus:border-[#1b4332] focus:ring-2 focus:ring-[#1b4332]/15 focus:outline-none"
              />
            </div>

            {/* Address */}
            <div>
              <label
                htmlFor="signup-address"
                className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
              >
                Address <span className="text-red-600">*</span>
              </label>
              <input
                id="signup-address"
                name="address"
                type="text"
                autoComplete="street-address"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="42 Harbor Boulevard"
                className="h-12 w-full rounded-xl border border-[#dfd9ce] bg-white px-4 text-sm text-[#171614] placeholder:text-[#9c958a] transition-colors focus:border-[#1b4332] focus:ring-2 focus:ring-[#1b4332]/15 focus:outline-none"
              />
            </div>

            {/* City & Country */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="signup-city"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
                >
                  City <span className="text-red-600">*</span>
                </label>
                <input
                  id="signup-city"
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Mumbai"
                  className="h-12 w-full rounded-xl border border-[#dfd9ce] bg-white px-4 text-sm text-[#171614] placeholder:text-[#9c958a] transition-colors focus:border-[#1b4332] focus:ring-2 focus:ring-[#1b4332]/15 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="signup-country"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
                >
                  Country <span className="text-red-600">*</span>
                </label>
                <input
                  id="signup-country"
                  name="country"
                  type="text"
                  autoComplete="country-name"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="India"
                  className="h-12 w-full rounded-xl border border-[#dfd9ce] bg-white px-4 text-sm text-[#171614] placeholder:text-[#9c958a] transition-colors focus:border-[#1b4332] focus:ring-2 focus:ring-[#1b4332]/15 focus:outline-none"
                />
              </div>
            </div>

            {/* Star Rating, Price Per Night, Total Rooms */}
            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <span className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase">
                  Star Rating
                </span>
                <div
                  role="radiogroup"
                  aria-label="Star rating"
                  className="flex h-12 items-center justify-between rounded-xl border border-[#dfd9ce] bg-white px-3"
                >
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((value) => {
                      const filled = value <= starRating;
                      return (
                        <button
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={starRating === value}
                          aria-label={`${value} ${value === 1 ? "star" : "stars"}`}
                          onClick={() => setStarRating(value)}
                          className="cursor-pointer rounded p-0.5 transition-transform hover:scale-110 focus:ring-2 focus:ring-[#1b4332]/25 focus:outline-none"
                        >
                          <svg
                            className={`h-4 w-4 ${
                              filled
                                ? "fill-[#9a5b25] text-[#9a5b25]"
                                : "fill-transparent text-[#cfc8bc]"
                            }`}
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                          </svg>
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-xs font-semibold text-[#5e5a54]">
                    {starRating}/5
                  </span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="signup-price"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
                >
                  Price / Night <span className="text-red-600">*</span>
                </label>
                <input
                  id="signup-price"
                  name="pricePerNight"
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  value={pricePerNight}
                  onChange={(e) => setPricePerNight(e.target.value)}
                  placeholder="185.5"
                  className="h-12 w-full rounded-xl border border-[#dfd9ce] bg-white px-4 text-sm text-[#171614] placeholder:text-[#9c958a] transition-colors focus:border-[#1b4332] focus:ring-2 focus:ring-[#1b4332]/15 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="signup-rooms"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
                >
                  Total Rooms <span className="text-red-600">*</span>
                </label>
                <input
                  id="signup-rooms"
                  name="totalRooms"
                  type="number"
                  min="1"
                  step="1"
                  required
                  value={totalRooms}
                  onChange={(e) => setTotalRooms(e.target.value)}
                  placeholder="25"
                  className="h-12 w-full rounded-xl border border-[#dfd9ce] bg-white px-4 text-sm text-[#171614] placeholder:text-[#9c958a] transition-colors focus:border-[#1b4332] focus:ring-2 focus:ring-[#1b4332]/15 focus:outline-none"
                />
              </div>
            </div>

            {/* Amenities */}
            <div>
              <span className="mb-2 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase">
                Amenities <span className="text-red-600">*</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_AMENITIES.map((amenity) => {
                  const selected = amenities.includes(amenity);
                  return (
                    <button
                      key={amenity}
                      type="button"
                      onClick={() => toggleAmenity(amenity)}
                      aria-pressed={selected}
                      className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        selected
                          ? "border-[#1b4332] bg-[#1b4332] text-[#faf9f6]"
                          : "border-[#dfd9ce] bg-white text-[#3b3833] hover:border-[#1b4332]/50 hover:bg-[#f3f0ea]"
                      }`}
                    >
                      {amenity}
                    </button>
                  );
                })}

                {customAddedAmenities.map((amenity) => (
                  <button
                    key={amenity}
                    type="button"
                    onClick={() => toggleAmenity(amenity)}
                    aria-label={`Remove ${amenity}`}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1b4332] bg-[#1b4332] px-3.5 py-1.5 text-xs font-medium text-[#faf9f6] transition-colors hover:bg-[#143326]"
                  >
                    {amenity}
                    <span aria-hidden="true">&times;</span>
                  </button>
                ))}
              </div>

              <div className="mt-3 flex gap-2">
                <input
                  id="signup-custom-amenity"
                  type="text"
                  value={customAmenity}
                  onChange={(e) => setCustomAmenity(e.target.value)}
                  onKeyDown={handleAmenityKeyDown}
                  placeholder="Add another amenity (e.g. Airport Shuttle)"
                  className="h-10 min-w-0 flex-1 rounded-xl border border-[#dfd9ce] bg-white px-3.5 text-xs text-[#171614] placeholder:text-[#9c958a] transition-colors focus:border-[#1b4332] focus:ring-2 focus:ring-[#1b4332]/15 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={addCustomAmenity}
                  className="h-10 shrink-0 cursor-pointer rounded-xl border border-[#dfd9ce] bg-white px-4 text-xs font-semibold text-[#171614] transition-colors hover:bg-[#f3f0ea]"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Image URL */}
            <div>
              <label
                htmlFor="signup-image-url"
                className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
              >
                Image URL <span className="text-red-600">*</span>
              </label>
              <input
                id="signup-image-url"
                name="imageUrl"
                type="url"
                required
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://example.com/hotel.jpg"
                className="h-12 w-full rounded-xl border border-[#dfd9ce] bg-white px-4 text-sm text-[#171614] placeholder:text-[#9c958a] transition-colors focus:border-[#1b4332] focus:ring-2 focus:ring-[#1b4332]/15 focus:outline-none"
              />
            </div>

            {/* Active Toggle */}
            <div className="flex items-center justify-between gap-4 rounded-xl border border-[#dfd9ce] bg-white px-4 py-3.5">
              <div>
                <label
                  htmlFor="signup-is-active"
                  className="block text-sm font-medium text-[#171614]"
                >
                  Active Listing
                </label>
                <p className="text-xs text-[#787269]">
                  Publish this property as active immediately upon signup.
                </p>
              </div>
              <button
                id="signup-is-active"
                type="button"
                role="switch"
                aria-checked={isActive}
                onClick={() => setIsActive((prev) => !prev)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus:ring-2 focus:ring-[#1b4332]/25 focus:outline-none ${
                  isActive ? "bg-[#1b4332]" : "bg-[#d6d0c4]"
                }`}
              >
                <span
                  className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-xs transition-transform ${
                    isActive ? "translate-x-5.5" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1b4332] px-6 text-sm font-semibold text-[#faf9f6] shadow-xs transition-all hover:bg-[#143326] active:scale-[0.99] disabled:opacity-60"
            >
              {isSubmitting ? "Submitting…" : "Create Account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#5e5a54]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#1b4332] underline-offset-4 transition-colors hover:text-[#143326] hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>

        <p className="text-center text-xs text-[#9c958a] lg:text-left">
          &copy; 2026 LieArkJourney · Travel Hotel Booking Portal
        </p>
      </div>
    </div>
  );
}
