"use client";

import { Calendar, Star } from "lucide-react";
import { useState } from "react";

type BookingCardProps = {
  studio: {
    _id?: string;
    title?: string;
    location?: string;
    imageUrl?: string;
    hourlyRate?: number | string;
    securityDeposit?: number | string;
  };
};

const BookingCard = ({ studio }: BookingCardProps) => {
  const hourlyRate = studio.hourlyRate ?? 0;
  const securityDeposit = studio.securityDeposit ?? 0;
  const [booking, setBooking] = useState(false);
  const [error, setError] = useState("");

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setBooking(true);
    setError("");
    try {
      const res = await fetch(`http://localhost:8000/booking`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          studioId: studio._id,
          title: studio.title || "Untitled Studio",
          location: studio.location || "",
          imageUrl: studio.imageUrl || "",
          hourlyRate,
          securityDeposit,
          status: "Pending",
          bookedAt: new Date().toISOString(),
        }),
      });
      if (!res.ok) throw new Error("booking failed");
      window.location.href = "/bookings";
    } catch {
      setError("Could not book this workspace. Please try again.");
      setBooking(false);
    }
  };

  return (
    <div className="h-fit rounded-2xl border border-border bg-card p-6 shadow-lg lg:sticky lg:top-24 dark:bg-[#161618]">
      <div className="flex items-center justify-between">
        <p className="text-3xl font-extrabold text-[#7c3aed]">
          ${hourlyRate}
          <span className="ml-1 text-sm font-medium text-muted-foreground">
            / hour
          </span>
        </p>
        <span className="flex items-center gap-1 text-sm font-bold text-foreground">
          <Star className="size-4 fill-amber-400 text-amber-400" />
          5.0
        </span>
      </div>

      <div className="mt-5 space-y-3 border-t border-border pt-5 text-sm">
        <p className="flex items-center justify-between">
          <span className="text-muted-foreground">Security Deposit</span>
          <span className="font-bold text-foreground">${securityDeposit}</span>
        </p>
        <p className="flex items-center justify-between gap-3">
          <span className="text-muted-foreground">Cancellation Policy</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">
            Free before shoot confirmation
          </span>
        </p>
        <p className="flex items-center justify-between gap-3">
          <span className="text-muted-foreground">Availability</span>
          <span className="font-bold text-foreground">
            Instant Request Slots
          </span>
        </p>
      </div>

      <button
        type="button"
        onClick={handleBooking}
        disabled={booking}
        className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#7c3aed] text-sm font-bold text-white shadow-md transition-colors hover:bg-[#6d28d9] disabled:opacity-60"
      >
        <Calendar className="size-4.5" />
        {booking ? "Booking..." : "Book Workspace Now"}
      </button>

      {error && (
        <p className="mt-3 text-center text-xs font-semibold text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
        You won't be charged immediately. Your reservation will enter Pending
        status for host approval.
      </p>
    </div>
  );
};

export default BookingCard;
