"use client";

import { ArrowLeft, Image, Mail, MapPin, Pencil, Users, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Studio } from "@/components/shared/studio-card";
import { StudioImageUpload } from "@/components/shared/studio-image-upload";
import { toast } from "@/components/ui/toast";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 pl-10 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20";
const labelClass = "text-sm font-semibold text-foreground";
const amenityList = [
  "Cyclorama Wall",
  "4K DMX Lighting Grid",
  "Soundproof Vocal Booth",
  "Acoustic Treatment Slat Walls",
  "Neve / SSL Preamps",
  "Shure SM7B Multi-Mic Setup",
  "Drive-In Loading Bay",
  "Hair & Makeup Vanity Station",
  "Client Lounge with Espresso Bar",
  "High-Speed Gigabit WiFi",
  "Green Screen / Blue Screen Drops",
  "Heavy Rigging Trusses (2-Ton)",
  "Electric Ceramic Kiln & Wheels",
  "Industrial Screen Printing Press",
];

export function EditStudioModal({
  studio,
  defaultOpen = false,
}: {
  studio: Studio;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const [imageUrl, setImageUrl] = useState(studio.imageUrl || "");
  const [imageUploading, setImageUploading] = useState(false);
  const router = useRouter();
  const closeEditor = () => {
    if (defaultOpen) {
      router.push("/my-studio-listings");
    } else {
      setOpen(false);
    }
  };

  // amenities অ্যারে বা স্ট্রিং — দুটোই চলবে
  const saved = Array.isArray(studio.amenities)
    ? studio.amenities
    : String(studio.amenities || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (imageUploading) return;
    const form = new FormData(e.currentTarget);
    const openingTime = form.get("openingTime");
    const closingTime = form.get("closingTime");
    if (
      typeof openingTime !== "string" ||
      typeof closingTime !== "string" ||
      openingTime >= closingTime
    ) {
      toast.add({
        type: "error",
        title: "Invalid studio hours",
        description: "Closing time must be later than opening time.",
      });
      return;
    }
    const data = Object.fromEntries(form.entries());

    try {
      const res = await fetch(`http://localhost:8000/studio/${studio._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, amenities: form.getAll("amenities") }),
      });
      if (!res.ok) throw new Error("Update failed");

      router.refresh();
      toast.add({
        type: "success",
        title: "Studio workspace updated successfully!",
        description: "Your changes are now live.",
      });
      if (defaultOpen) {
        router.push("/my-studio-listings");
      } else {
        setOpen(false);
      }
    } catch (err) {
      toast.add({
        type: "error",
        title: "Could not update the studio",
        description: err instanceof Error ? err.message : "Please try again.",
      });
    }
  };

  return (
    <>
      <button
        type="button"
        aria-label="Edit listing"
        onClick={() => setOpen(true)}
        className="rounded-lg p-2 text-sky-600 transition-colors hover:bg-sky-50 dark:text-sky-400 dark:hover:bg-sky-500/10"
      >
        <Pencil className="size-4" />
      </button>

      {open && (
        // biome-ignore lint/a11y/noStaticElementInteractions: backdrop — Escape ও ক্লোস বাটন দিয়েও বন্ধ করা যায়
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-black/60 p-4 backdrop-blur-sm sm:p-6"
          onClick={closeEditor}
          onKeyDown={(e) => {
            if (e.key === "Escape") closeEditor();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Edit Studio Workspace"
            className="mx-auto my-8 w-full max-w-3xl rounded-2xl border border-border bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          >
            <div className="p-6 sm:p-8">
              {/* Header */}
              <button
                type="button"
                onClick={closeEditor}
                className="flex items-center gap-1.5 text-sm font-bold text-[#7c3aed] transition-colors hover:text-[#6d28d9] dark:text-[#a78bfa]"
              >
                <ArrowLeft className="size-4" />
                Back to My Listings
              </button>
              <div className="mt-3 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                    Edit Studio Workspace
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Update pricing, capacity, specs, and equipment for{" "}
                    {studio.title || "this studio"}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={closeEditor}
                  className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-[#f9fafb] hover:text-foreground dark:hover:bg-[#101012]"
                >
                  <X className="size-5" />
                </button>
              </div>

              <hr className="mt-6 border-border" />

              {/* Form */}
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div>
                  <label htmlFor="edit-title" className={labelClass}>
                    Studio Title / Space Name{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Image className="pointer-events-none absolute top-3.5 left-3.5 size-4 text-muted-foreground" />
                    <input
                      id="edit-title"
                      name="title"
                      required
                      defaultValue={studio.title || ""}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="edit-category" className={labelClass}>
                      Studio Discipline / Category{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="edit-category"
                      name="category"
                      required
                      defaultValue={studio.category || ""}
                      className={inputClass}
                    >
                      <option value="">Select a category</option>
                      <option>Music Suite</option>
                      <option>Film Stage</option>
                      <option>Art Workshop</option>
                      <option>Sound Stage</option>
                      <option>Photo Studio</option>
                      <option>Podcast Room</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="edit-capacity" className={labelClass}>
                      Max Creator Capacity{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Users className="pointer-events-none absolute top-3.5 left-3.5 size-4 text-muted-foreground" />
                      <input
                        id="edit-capacity"
                        name="capacity"
                        type="number"
                        required
                        defaultValue={studio.capacity ?? ""}
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="edit-rate" className={labelClass}>
                      Hourly Rate ($ USD){" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute top-3.5 left-3.5 text-sm text-muted-foreground">
                        $
                      </span>
                      <input
                        id="edit-rate"
                        name="hourlyRate"
                        type="number"
                        required
                        defaultValue={studio.hourlyRate ?? ""}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="edit-deposit" className={labelClass}>
                      Refundable Security Deposit ($ USD)
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute top-3.5 left-3.5 text-sm text-muted-foreground">
                        $
                      </span>
                      <input
                        id="edit-deposit"
                        name="securityDeposit"
                        type="number"
                        defaultValue={studio.securityDeposit ?? ""}
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="edit-location" className={labelClass}>
                    Location / Full Address{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute top-3.5 left-3.5 size-4 text-muted-foreground" />
                    <input
                      id="edit-location"
                      name="location"
                      required
                      defaultValue={studio.location || ""}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="edit-opening-time" className={labelClass}>
                      Opening Time <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="edit-opening-time"
                      name="openingTime"
                      type="time"
                      required
                      defaultValue={studio.openingTime || "09:00"}
                      className={`${inputClass} dark:[color-scheme:dark]`}
                    />
                  </div>
                  <div>
                    <label htmlFor="edit-closing-time" className={labelClass}>
                      Closing Time <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="edit-closing-time"
                      name="closingTime"
                      type="time"
                      required
                      defaultValue={studio.closingTime || "18:00"}
                      className={`${inputClass} dark:[color-scheme:dark]`}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground sm:col-span-2">
                    Bookable times are offered in one-hour slots within these
                    hours.
                  </p>
                </div>

                <StudioImageUpload
                  id="edit-image"
                  value={imageUrl}
                  onChange={setImageUrl}
                  onUploadingChange={setImageUploading}
                />

                {/* Amenities */}
                <div>
                  <p className={labelClass}>
                    Included Amenities &amp; Production Gear
                  </p>
                  <div className="mt-2 grid gap-x-6 gap-y-3 rounded-xl border border-border bg-[#f9fafb] p-4 dark:bg-[#101012] sm:grid-cols-2">
                    {amenityList.map((item) => (
                      <label
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-foreground"
                      >
                        <input
                          type="checkbox"
                          name="amenities"
                          value={item}
                          defaultChecked={saved.includes(item)}
                          className="size-4 shrink-0 accent-[#7c3aed]"
                        />
                        {item}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="edit-overview" className={labelClass}>
                    Detailed Studio Overview &amp; Equipment Specifications{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="edit-overview"
                    name="overview"
                    required
                    rows={4}
                    defaultValue={studio.overview || ""}
                    className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20"
                  />
                </div>

                {/* Read-only host info */}
                <div className="rounded-xl bg-[#f9fafb] p-4 dark:bg-[#101012]">
                  <p className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                    Read-Only Host Information
                  </p>
                  <div className="mt-3 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
                    <span className="flex items-center gap-2">
                      <Users className="size-4" />
                      Host: {studio.hostName || "StudioSpace Host"}
                    </span>
                    <span className="flex items-center gap-2">
                      <Mail className="size-4" />
                      Email: {studio.hostEmail || "host@studiospace.io"}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={imageUploading}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#7c3aed] text-sm font-bold text-white shadow-md transition-colors hover:bg-[#6d28d9] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {imageUploading ? "Uploading image..." : "Save Changes"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
