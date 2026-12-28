"use client";

import { FormEvent, KeyboardEvent, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useCookies } from "react-cookie";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  ApiBlogPost,
  CreateBlogPayload,
  createBlog,
  fetchApiBlogs,
  resetCreateBlogState,
  resetUpdateBlogState,
  selectAuth,
  selectCreateBlogLoading,
  selectUpdateBlogLoading,
  updateBlog,
} from "@/redux/features/myFunction";
import { useToast } from "@/components/ToastProvider";
import { UploadDropzone } from "../../../utils/uploadthing";
import {
  AUTH_COOKIE_NAMES,
  parseAuthUserCookie,
} from "../../../utils/authCookies";

interface BlogPostModalProps {
  isOpen: boolean;
  onClose: () => void;
  blogToEdit?: ApiBlogPost | null;
}

const CATEGORIES = [
  "RESORT",
  "HOTEL",
  "VILLA",
  "COTTAGE",
  "BOUTIQUE",
  "HOMESTAY",
];

const PRESET_HIGHLIGHTS = [
  "Panoramic mountain views",
  "Luxury accommodation",
  "Relaxing spa",
  "Family-friendly activities",
  "Riverside accommodation",
  "Nature walks",
];

const PRESET_AMENITIES = [
  "Restaurant",
  "Spa",
  "Activity centre",
  "Room service",
  "Free WiFi",
  "Parking",
  "Swimming pool",
];

const PRESET_TAGS = [
  "#Manali",
  "#Luxury Resort",
  "#Mountain View",
  "#Family Vacation",
  "#Himalayas",
  "#Nature Retreat",
];

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

interface ChipBuilderProps {
  id: string;
  label: string;
  presets: string[];
  values: string[];
  placeholder: string;
  ensureHash?: boolean;
  onChange: (next: string[]) => void;
}

function ChipBuilder({
  id,
  label,
  presets,
  values,
  placeholder,
  ensureHash = false,
  onChange,
}: ChipBuilderProps) {
  const [input, setInput] = useState("");

  const toggleValue = (val: string) => {
    onChange(
      values.includes(val)
        ? values.filter((item) => item !== val)
        : [...values, val]
    );
  };

  const addCustom = () => {
    const raw = input.trim();
    if (!raw) return;
    const formatted = ensureHash ? `#${raw.replace(/^#+/, "").trim()}` : raw;
    if (!formatted || formatted === "#") return;
    const exists = values.some(
      (item) => item.toLowerCase() === formatted.toLowerCase()
    );
    if (!exists) {
      onChange([...values, formatted]);
    }
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addCustom();
    }
  };

  const customValues = values.filter((item) => !presets.includes(item));

  return (
    <div className="min-w-0">
      <span className="mb-2 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase">
        {label}
      </span>
      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {presets.map((item) => {
          const active = values.includes(item);
          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              onClick={() => toggleValue(item)}
              className={`max-w-full cursor-pointer rounded-full border px-3 py-1 text-left text-xs font-medium break-words transition-colors ${active
                  ? "border-[#1b4332] bg-[#edf3ef] text-[#1b4332]"
                  : "border-[#dfd9ce] bg-white text-[#5e5a54] hover:border-[#1b4332]/40 hover:text-[#171614]"
                }`}
            >
              {item}
            </button>
          );
        })}

        {customValues.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => toggleValue(item)}
            aria-label={`Remove ${item}`}
            className="inline-flex max-w-full cursor-pointer items-center gap-1 rounded-full border border-[#1b4332] bg-[#1b4332] px-3 py-1 text-xs font-medium break-words text-white transition-colors hover:bg-[#143326]"
          >
            <span className="truncate">{item}</span>
            <span className="shrink-0" aria-hidden="true">
              &times;
            </span>
          </button>
        ))}
      </div>

      <div className="mt-2.5 flex min-w-0 gap-2">
        <input
          id={id}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="h-10 min-w-0 flex-1 rounded-xl border border-[#dfd9ce] bg-[#faf9f6] px-3.5 text-sm text-[#171614] placeholder:text-[#9c958a] focus:border-[#1b4332] focus:bg-white focus:ring-2 focus:ring-[#1b4332]/12 focus:outline-none sm:h-9 sm:text-xs"
        />
        <button
          type="button"
          onClick={addCustom}
          className="h-10 shrink-0 cursor-pointer rounded-xl border border-[#dfd9ce] bg-white px-4 text-xs font-semibold text-[#171614] transition-colors hover:bg-[#f3f0ea] sm:h-9"
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default function BlogPostModal({
  isOpen,
  onClose,
  blogToEdit,
}: BlogPostModalProps) {
  const dispatch = useAppDispatch();
  const { showToast } = useToast();
  const auth = useAppSelector(selectAuth);
  const isCreating = useAppSelector(selectCreateBlogLoading);
  const isUpdating = useAppSelector(selectUpdateBlogLoading);
  const isEditMode = Boolean(blogToEdit?.id);
  const isSubmitting = isEditMode ? isUpdating : isCreating;
  const [cookies] = useCookies([
    AUTH_COOKIE_NAMES.accessToken,
    AUTH_COOKIE_NAMES.user,
  ]);

  const cookieUser = parseAuthUserCookie(cookies[AUTH_COOKIE_NAMES.user]);
  const cookieHotelId =
    (cookieUser && typeof cookieUser.hotelId === "string"
      ? cookieUser.hotelId
      : cookieUser && typeof cookieUser.hotel_id === "string"
        ? cookieUser.hotel_id
        : cookieUser &&
          cookieUser.hotel &&
          typeof cookieUser.hotel === "object" &&
          !Array.isArray(cookieUser.hotel) &&
          typeof (cookieUser.hotel as Record<string, unknown>).id === "string"
          ? ((cookieUser.hotel as Record<string, unknown>).id as string)
          : undefined) ??
    (auth.user && typeof auth.user.hotelId === "string"
      ? auth.user.hotelId
      : undefined);

  const [category, setCategory] = useState(
    blogToEdit?.category?.trim() || "RESORT"
  );
  const [badgeLabel, setBadgeLabel] = useState(
    blogToEdit?.badgeLabel?.trim() || ""
  );
  const [title, setTitle] = useState(blogToEdit?.title?.trim() || "");
  const [uploadedUrl, setUploadedUrl] = useState(
    blogToEdit?.coverImageUrl?.trim() || ""
  );
  const [uploadedImageName, setUploadedImageName] = useState<string | null>(
    blogToEdit?.coverImageUrl?.trim() ? "Current cover image" : null
  );
  const [uploadedImageSize, setUploadedImageSize] = useState<number | null>(
    null
  );
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);
  const [publishedBy, setPublishedBy] = useState(
    blogToEdit?.publishedBy?.trim() || ""
  );
  const [excerpt, setExcerpt] = useState(blogToEdit?.excerpt?.trim() || "");
  const [content, setContent] = useState(blogToEdit?.content?.trim() || "");
  const [highlights, setHighlights] = useState<string[]>(
    blogToEdit?.highlights ?? []
  );
  const [tags, setTags] = useState<string[]>(blogToEdit?.tags ?? []);
  const [propertyName, setPropertyName] = useState(
    blogToEdit?.propertyName?.trim() || ""
  );
  const [location, setLocation] = useState(blogToEdit?.location?.trim() || "");
  const [address, setAddress] = useState(blogToEdit?.address?.trim() || "");
  const [amenities, setAmenities] = useState<string[]>(
    blogToEdit?.amenities ?? []
  );
  const [bookingUrl, setBookingUrl] = useState(
    blogToEdit?.bookingUrl?.trim() || ""
  );
  const [error, setError] = useState<string | null>(null);

  const categoryOptions =
    category && !CATEGORIES.includes(category)
      ? [category, ...CATEGORIES]
      : CATEGORIES;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === "undefined") return null;

  const clearUploadedImage = () => {
    setUploadedUrl("");
    setUploadedImageName(null);
    setUploadedImageSize(null);
    setImageError(null);
  };

  const resetForm = () => {
    setCategory("RESORT");
    setBadgeLabel("");
    setTitle("");
    clearUploadedImage();
    setPublishedBy("");
    setExcerpt("");
    setContent("");
    setHighlights([]);
    setTags([]);
    setPropertyName("");
    setLocation("");
    setAddress("");
    setAmenities([]);
    setBookingUrl("");
    setError(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedCategory = category.trim();
    const trimmedBadgeLabel = badgeLabel.trim();
    const trimmedTitle = title.trim();
    const trimmedCoverImageUrl = uploadedUrl.trim();
    const trimmedPublishedBy = publishedBy.trim();
    const trimmedExcerpt = excerpt.trim();
    const trimmedContent = content.trim();
    const trimmedPropertyName = propertyName.trim();
    const trimmedLocation = location.trim();
    const trimmedAddress = address.trim();
    const trimmedBookingUrl = bookingUrl.trim();

    if (isUploadingImage) {
      setError("Please wait for the cover image upload to finish.");
      return;
    }
    if (!trimmedCategory) {
      setError("Please select a category.");
      return;
    }
    if (!trimmedTitle) {
      setError("Please enter the blog title.");
      return;
    }
    if (!trimmedContent) {
      setError("Please enter the blog content.");
      return;
    }
    if (trimmedCoverImageUrl && !isValidHttpUrl(trimmedCoverImageUrl)) {
      setError("Cover image URL must start with http:// or https://.");
      return;
    }
    if (trimmedBookingUrl && !isValidHttpUrl(trimmedBookingUrl)) {
      setError("Booking URL must start with http:// or https://.");
      return;
    }

    const baseFields = {
      category: trimmedCategory,
      ...(trimmedBadgeLabel ? { badgeLabel: trimmedBadgeLabel } : {}),
      title: trimmedTitle,
      ...(trimmedCoverImageUrl ? { coverImageUrl: trimmedCoverImageUrl } : {}),
      ...(trimmedPublishedBy ? { publishedBy: trimmedPublishedBy } : {}),
      ...(trimmedExcerpt ? { excerpt: trimmedExcerpt } : {}),
      content: trimmedContent,
      highlights,
      tags,
      ...(trimmedPropertyName ? { propertyName: trimmedPropertyName } : {}),
      ...(trimmedLocation ? { location: trimmedLocation } : {}),
      ...(trimmedAddress ? { address: trimmedAddress } : {}),
      amenities,
      ...(trimmedBookingUrl ? { bookingUrl: trimmedBookingUrl } : {}),
      status: blogToEdit?.status || "ACTIVE",
    };

    const accessToken =
      typeof cookies[AUTH_COOKIE_NAMES.accessToken] === "string"
        ? cookies[AUTH_COOKIE_NAMES.accessToken]
        : undefined;

    try {
      if (isEditMode && blogToEdit?.id) {
        await dispatch(
          updateBlog({
            id: blogToEdit.id,
            ...baseFields,
            accessToken,
          })
        ).unwrap();
        dispatch(fetchApiBlogs({ accessToken }));
        dispatch(resetUpdateBlogState());
        showToast("Blog story updated!", "success");
      } else {
        const payload: CreateBlogPayload = {
          ...(cookieHotelId ? { hotelId: cookieHotelId } : {}),
          ...baseFields,
          status: "ACTIVE",
        };
        await dispatch(createBlog({ ...payload, accessToken })).unwrap();
        dispatch(fetchApiBlogs({ accessToken }));
        dispatch(resetCreateBlogState());
        showToast("Blog story published!", "success");
      }
      resetForm();
      onClose();
    } catch (err) {
      const errorMessage =
        typeof err === "string"
          ? err
          : isEditMode
            ? "Failed to update blog post. Please try again."
            : "Failed to publish blog post. Please try again.";
      setError(errorMessage);
      showToast(errorMessage, "error");
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="post-blog-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#171614]/50 p-0 backdrop-blur-xs sm:items-center sm:p-4 md:p-6"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative flex h-[92dvh] max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-[#e7e2d9] bg-[#faf9f6] shadow-2xl sm:h-auto sm:max-h-[90dvh] sm:rounded-[24px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pinned Header */}
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[#e7e2d9] bg-white px-4 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold tracking-[0.18em] text-[#9a5b25] uppercase sm:text-[11px]">
              {isEditMode ? "Edit Travel Journal" : "New Travel Journal"}
            </p>
            <h2
              id="post-blog-title"
              className="mt-0.5 font-serif text-xl font-medium text-[#171614] sm:mt-1 sm:text-3xl"
            >
              {isEditMode ? "Update blog post" : "Post a new blog"}
            </h2>
            <p className="mt-0.5 text-xs text-[#6e6961] sm:mt-1">
              Fields match your{" "}
              <code className="font-mono text-[11px]">
                {isEditMode
                  ? `PATCH /api/v1/blogs/${blogToEdit?.id}`
                  : "POST /api/v1/blogs"}
              </code>{" "}
              payload directly.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isEditMode ? "Close edit blog form" : "Close post blog form"}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#e7e2d9] bg-[#faf9f6] text-[#4a4640] transition-colors hover:bg-[#edf3ef] hover:text-[#1b4332]"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {/* Form Wrapper */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex min-h-0 flex-1 flex-col overflow-hidden"
        >
          {/* Scrollable Body */}
          <div className="min-h-0 flex-1 space-y-4 overflow-x-hidden overflow-y-auto overscroll-contain px-4 py-4 sm:space-y-5 sm:px-7 sm:py-6">
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700 sm:text-sm"
              >
                {error}
              </div>
            )}

            {/* Section 1: Meta & Classification */}
            <section className="min-w-0 space-y-4 rounded-2xl border border-[#e7e2d9] bg-white p-4 shadow-xs sm:p-5">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-[#1b4332] uppercase">
                Blog Classification &amp; Header
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="blog-category"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
                  >
                    Category <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="blog-category"
                      name="category"
                      required
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="h-11 w-full appearance-none rounded-xl border border-[#dfd9ce] bg-[#faf9f6] pr-10 pl-3.5 text-base text-[#171614] focus:border-[#1b4332] focus:bg-white focus:outline-none sm:text-sm"
                    >
                      {categoryOptions.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    <svg
                      className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#6e6961]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </div>
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="blog-badge-label"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
                  >
                    Badge Label
                  </label>
                  <input
                    id="blog-badge-label"
                    name="badgeLabel"
                    type="text"
                    value={badgeLabel}
                    onChange={(e) => setBadgeLabel(e.target.value)}
                    placeholder="Luxury Mountain Resort"
                    className="h-11 w-full rounded-xl border border-[#dfd9ce] bg-[#faf9f6] px-3.5 text-base text-[#171614] placeholder:text-[#9c958a] focus:border-[#1b4332] focus:bg-white focus:outline-none sm:px-4 sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="blog-title"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
                >
                  Title <span className="text-red-600">*</span>
                </label>
                <input
                  id="blog-title"
                  name="title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Discover Luxury at Sterling Manali"
                  className="h-11 w-full rounded-xl border border-[#dfd9ce] bg-[#faf9f6] px-3.5 text-base text-[#171614] placeholder:text-[#9c958a] focus:border-[#1b4332] focus:bg-white focus:ring-2 focus:ring-[#1b4332]/12 focus:outline-none sm:px-4 sm:text-sm"
                />
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="min-w-0">
                  <label
                    htmlFor="blog-published-by"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
                  >
                    Published By
                  </label>
                  <input
                    id="blog-published-by"
                    name="publishedBy"
                    type="text"
                    value={publishedBy}
                    onChange={(e) => setPublishedBy(e.target.value)}
                    placeholder="Sterling Holidays"
                    className="h-11 w-full rounded-xl border border-[#dfd9ce] bg-[#faf9f6] px-3.5 text-base text-[#171614] placeholder:text-[#9c958a] focus:border-[#1b4332] focus:bg-white focus:outline-none sm:px-4 sm:text-sm"
                  />
                </div>

                {/* Cover Image Upload (hidden once uploaded) */}
                <div className="min-w-0">
                  <span className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase">
                    Cover Image
                  </span>

                  {uploadedUrl ? (
                    <div className="flex flex-col gap-3 rounded-xl border border-[#c8dbd0] bg-[#f5f8f6] p-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-[#e7e2d9] bg-white">
                          <Image
                            src={uploadedUrl}
                            alt={uploadedImageName ?? "Uploaded cover image"}
                            fill
                            unoptimized
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="truncate text-sm font-medium text-[#171614]">
                              {uploadedImageName ?? "Cover image uploaded"}
                            </p>
                            <span className="inline-flex shrink-0 items-center rounded-full border border-[#c8dbd0] bg-[#edf3ef] px-2 py-0.5 text-[10px] font-semibold text-[#1b4332]">
                              Uploaded
                            </span>
                          </div>
                          {uploadedImageSize !== null && (
                            <p className="text-[11px] text-[#6e6961]">
                              {formatFileSize(uploadedImageSize)}
                            </p>
                          )}
                          <p className="mt-0.5 truncate font-mono text-[10px] text-[#787269]">
                            {uploadedUrl}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={clearUploadedImage}
                        className="shrink-0 cursor-pointer self-end rounded-lg px-3 py-1.5 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50 sm:self-center"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <UploadDropzone
                      endpoint="imageUploader"
                      config={{ mode: "auto" }}
                      onUploadBegin={() => {
                        setImageError(null);
                        setError(null);
                        setIsUploadingImage(true);
                      }}
                      onClientUploadComplete={(res) => {
                        setIsUploadingImage(false);
                        const first = res?.[0];
                        const uploadedUrl =
                          first?.ufsUrl ||
                          first?.url ||
                          first?.serverData?.url ||
                          "";

                        if (!uploadedUrl) {
                          const msg =
                            "Upload finished, but no image URL was returned.";
                          setImageError(msg);
                          showToast(msg, "error");
                          return;
                        }

                        console.log("Selected image url", uploadedUrl);
                        setUploadedUrl(uploadedUrl.trim());
                        setUploadedImageName(first?.name ?? "Cover image");
                        setUploadedImageSize(
                          typeof first?.size === "number" ? first.size : null
                        );
                        showToast(
                          "Cover image uploaded successfully!",
                          "success"
                        );
                      }}
                      onUploadError={(uploadError) => {
                        setIsUploadingImage(false);
                        const msg = `Image upload failed: ${uploadError.message}`;
                        setImageError(msg);
                        showToast(msg, "error");
                      }}
                      content={{
                        label({ ready, isUploading }) {
                          if (isUploading) return "Uploading image…";
                          if (ready) {
                            return (
                              <span className="inline-flex h-10 items-center justify-center rounded-full bg-[#1b4332] px-5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#143326]">
                                Choose Image File
                              </span>
                            );
                          }
                          return "Preparing uploader…";
                        },
                        allowedContent: "Drag & drop or click · Image (max 4 MB)",
                      }}
                      appearance={{
                        container:
                          "mt-0 cursor-pointer rounded-xl border-2 border-dashed border-[#dfd9ce] bg-[#faf9f6] px-5 py-6 text-center transition-colors hover:border-[#1b4332]/50 hover:bg-[#edf3ef]/30 ut-uploading:cursor-wait ut-uploading:border-[#1b4332]/40 ut-uploading:bg-[#edf3ef]/50",
                        uploadIcon: "mx-auto h-9 w-9 text-[#1b4332]",
                        label:
                          "mt-3 flex w-auto cursor-pointer items-center justify-center text-sm font-medium text-[#1b4332] hover:text-[#143326]",
                        allowedContent: "mt-2 h-auto text-xs text-[#787269]",
                        button: "hidden",
                      }}
                    />
                  )}

                  {imageError && (
                    <p role="alert" className="mt-1.5 text-xs text-red-600">
                      {imageError}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Section 2: Article Copy */}
            <section className="min-w-0 space-y-4 rounded-2xl border border-[#e7e2d9] bg-white p-4 shadow-xs sm:p-5">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-[#9a5b25] uppercase">
                Article Content
              </h3>

              <div>
                <label
                  htmlFor="blog-excerpt"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
                >
                  Excerpt
                </label>
                <textarea
                  id="blog-excerpt"
                  name="excerpt"
                  rows={2}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Enjoy a luxurious mountain retreat surrounded by pine forests and Himalayan peaks."
                  className="w-full resize-y rounded-xl border border-[#dfd9ce] bg-[#faf9f6] px-3.5 py-2.5 text-base text-[#171614] placeholder:text-[#9c958a] focus:border-[#1b4332] focus:bg-white focus:ring-2 focus:ring-[#1b4332]/12 focus:outline-none sm:px-4 sm:py-3 sm:text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="blog-content"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
                >
                  Content <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="blog-content"
                  name="content"
                  rows={4}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Sterling Manali offers a peaceful escape in the village of Prini..."
                  className="w-full resize-y rounded-xl border border-[#dfd9ce] bg-[#faf9f6] px-3.5 py-2.5 text-base text-[#171614] placeholder:text-[#9c958a] focus:border-[#1b4332] focus:bg-white focus:ring-2 focus:ring-[#1b4332]/12 focus:outline-none sm:px-4 sm:py-3 sm:text-sm"
                />
              </div>
            </section>

            {/* Section 3: Property & Booking Details */}
            <section className="min-w-0 space-y-4 rounded-2xl border border-[#e7e2d9] bg-white p-4 shadow-xs sm:p-5">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-[#1b4332] uppercase">
                Property &amp; Booking Details
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="blog-property-name"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
                  >
                    Property Name
                  </label>
                  <input
                    id="blog-property-name"
                    name="propertyName"
                    type="text"
                    value={propertyName}
                    onChange={(e) => setPropertyName(e.target.value)}
                    placeholder="Sterling Manali"
                    className="h-11 w-full rounded-xl border border-[#dfd9ce] bg-[#faf9f6] px-3.5 text-base text-[#171614] placeholder:text-[#9c958a] focus:border-[#1b4332] focus:bg-white focus:outline-none sm:px-4 sm:text-sm"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="blog-location"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
                  >
                    Location
                  </label>
                  <input
                    id="blog-location"
                    name="location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Prini, Manali"
                    className="h-11 w-full rounded-xl border border-[#dfd9ce] bg-[#faf9f6] px-3.5 text-base text-[#171614] placeholder:text-[#9c958a] focus:border-[#1b4332] focus:bg-white focus:outline-none sm:px-4 sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="blog-address"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
                >
                  Address
                </label>
                <input
                  id="blog-address"
                  name="address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Naggar Highway, Left Bank Road, Prini, Manali, Kullu, Himachal Pradesh 175143"
                  className="h-11 w-full rounded-xl border border-[#dfd9ce] bg-[#faf9f6] px-3.5 text-base text-[#171614] placeholder:text-[#9c958a] focus:border-[#1b4332] focus:bg-white focus:outline-none sm:px-4 sm:text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="blog-booking-url"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[#3b3833] uppercase"
                >
                  Booking URL
                </label>
                <input
                  id="blog-booking-url"
                  name="bookingUrl"
                  type="url"
                  value={bookingUrl}
                  onChange={(e) => setBookingUrl(e.target.value)}
                  placeholder="https://www.sterlingholidays.com/resorts-hotels/manali"
                  className="h-11 w-full rounded-xl border border-[#dfd9ce] bg-[#faf9f6] px-3.5 text-base text-[#171614] placeholder:text-[#9c958a] focus:border-[#1b4332] focus:bg-white focus:outline-none sm:px-4 sm:text-sm"
                />
              </div>
            </section>

            {/* Section 4: Highlights, Tags & Amenities */}
            <section className="min-w-0 space-y-5 rounded-2xl border border-[#e7e2d9] bg-white p-4 shadow-xs sm:p-5">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-[#1b4332] uppercase">
                Highlights, Tags &amp; Amenities
              </h3>

              <ChipBuilder
                id="blog-custom-highlight"
                label="Highlights"
                presets={PRESET_HIGHLIGHTS}
                values={highlights}
                placeholder="Add custom highlight"
                onChange={setHighlights}
              />

              <ChipBuilder
                id="blog-custom-tag"
                label="Tags"
                presets={PRESET_TAGS}
                values={tags}
                ensureHash
                placeholder="Add custom tag (e.g. Himachal)"
                onChange={setTags}
              />

              <ChipBuilder
                id="blog-custom-amenity"
                label="Amenities"
                presets={PRESET_AMENITIES}
                values={amenities}
                placeholder="Add custom amenity"
                onChange={setAmenities}
              />
            </section>
          </div>

          {/* Pinned Footer */}
          <div className="flex shrink-0 flex-col-reverse gap-2.5 border-t border-[#e7e2d9] bg-white px-4 py-3.5 sm:flex-row sm:justify-end sm:gap-3 sm:px-7 sm:py-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full border border-[#dfd9ce] bg-white px-6 text-sm font-semibold text-[#4a4640] transition-colors hover:bg-[#f3f0ea] disabled:opacity-60 sm:w-auto"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || isUploadingImage}
              className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1b4332] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#143326] active:scale-[0.98] disabled:opacity-60 sm:w-auto"
            >
              {isUploadingImage
                ? "Uploading image…"
                : isSubmitting
                  ? isEditMode
                    ? "Updating…"
                    : "Publishing…"
                  : isEditMode
                    ? "Update Blog"
                    : "Publish Blog"}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
