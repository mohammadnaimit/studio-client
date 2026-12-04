"use client";

import { Calendar, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";

type BookingCardProps = {
  studio: {
    _id?: string;
    title?: string;
    location?: string;
    imageUrl?: string;
    hourlyRate?: number | string;
    securityDeposit?: number | string;
    rating?: number | string;
  };
};

const today = new Date().toISOString().slice(0, 10);

const BookingCard = ({ studio }: BookingCardProps) => {
  const router = useRouter();
  const hourlyRate = studio.hourlyRate ?? 0;
  const securityDeposit = studio.securityDeposit ?? 0;
  const [booking, setBooking] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(today);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [availabilityError, setAvailabilityError] = useState("");

  useEffect(() => {
    if (!open) return;
    if (!studio._id) {
      setAvailabilityError("Studio information is unavailable.");
      return;
    }

    const controller = new AbortController();
    const loadAvailability = async () => {
      setAvailabilityLoading(true);
      setAvailabilityError("");
      setAvailableSlots([]);
      setSelectedSlot("");

      try {
        const response = await fetch(
          `http://localhost:8000/studio/${studio._id}/availability?date=${encodeURIComponent(date)}`,
          { signal: controller.signal },
        );
        if (!response.ok) {
          const details = await response.text();
          throw new Error(
            details || `Availability API returned status ${response.status}.`,
          );
        }

        const payload: unknown = await response.json();
        if (
          typeof payload !== "object" ||
          payload === null ||
          !("availableSlots" in payload) ||
          !Array.isArray(payload.availableSlots) ||
          !payload.availableSlots.every(
            (slot: unknown) => typeof slot === "string",
          )
        ) {
          throw new Error("The availability response was invalid.");
        }
        setAvailableSlots(payload.availableSlots);
      } catch (availabilityError: unknown) {
        if (controller.signal.aborted) return;
        setAvailabilityError(
          availabilityError instanceof Error
            ? availabilityError.message
            : "Could not load available times.",
        );
      } finally {
        if (!controller.signal.aborted) setAvailabilityLoading(false);
      }
    };

    void loadAvailability();
    return () => controller.abort();
  }, [date, open, studio._id]);

  const handleBooking = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedSlot || !availableSlots.includes(selectedSlot)) {
      setError("Choose an available start time before requesting a booking.");
      return;
    }

    setBooking(true);
    setError("");
    try {
      const { data: session, error: sessionError } =
        await authClient.getSession();
      if (sessionError) throw new Error(sessionError.message);
      if (!session?.user) {
        toast.add({
          type: "warning",
          title: "Sign in to book a studio",
          description: "Create an account or sign in before requesting a slot.",
        });
        setBooking(false);
        router.push("/sign-in?next=/bookings");
        return;
      }

      const res = await fetch("http://localhost:8000/booking", {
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
          bookerEmail: session.user.email,
          date,
          startTime: selectedSlot,
          status: "Pending",
          bookedAt: new Date().toISOString(),
        }),
      });
      if (!res.ok) {
        const details = await res.text();
        throw new Error(
          details || `Booking API returned status ${res.status}.`,
        );
      }
      toast.add({
        type: "success",
        title: "Booking requested!",
        description: "Your reservation is now pending host approval.",
      });
      setOpen(false);
      // reload নয় — client-side navigation, toast থেকে যাবে
      router.push("/bookings");
    } catch (bookingError: unknown) {
      const message =
        bookingError instanceof Error
          ? bookingError.message
          : "Something went wrong. Please try again.";
      toast.add({
        type: "error",
        title: "Could not book this workspace",
        description: message,
      });
      setError(message);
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
          {studio.rating ? Number(studio.rating).toFixed(1) : "New"}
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

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#7c3aed] text-sm font-bold text-white shadow-md transition-colors hover:bg-[#6d28d9] disabled:opacity-60">
          <Calendar className="size-4.5" />
          Book Workspace Now
        </DialogTrigger>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Request a studio booking</DialogTitle>
            <DialogDescription>
              Pick a date and an available start time. Your request will be sent
              to the host as pending.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleBooking} className="space-y-4">
            <label className="block text-sm font-semibold text-foreground">
              Booking date
              <input
                type="date"
                required
                min={today}
                value={date}
                onChange={(event) => {
                  setDate(event.target.value);
                  setError("");
                }}
                className="mt-1.5 h-11 w-full rounded-lg border border-border bg-background px-3 text-sm dark:[color-scheme:dark]"
              />
            </label>
            <label className="block text-sm font-semibold text-foreground">
              Start time
              <select
                required
                value={selectedSlot}
                onChange={(event) => setSelectedSlot(event.target.value)}
                disabled={
                  booking || availabilityLoading || !availableSlots.length
                }
                className="mt-1.5 h-11 w-full rounded-lg border border-border bg-background px-3 text-sm disabled:opacity-60"
              >
                <option value="">
                  {availabilityLoading
                    ? "Loading available times..."
                    : availableSlots.length
                      ? "Choose a start time"
                      : "No available times"}
                </option>
                {availableSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </label>
            {availabilityError && (
              <p role="alert" className="text-sm text-red-600">
                Could not load available times: {availabilityError}
              </p>
            )}
            {!availabilityLoading &&
              !availabilityError &&
              availableSlots.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  No time slots are available for this date. Try another date.
                </p>
              )}
            {error && (
              <p role="alert" className="text-sm text-red-600">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={
                booking ||
                availabilityLoading ||
                !selectedSlot ||
                !availableSlots.includes(selectedSlot)
              }
              className="flex h-11 w-full items-center justify-center rounded-lg bg-[#7c3aed] px-4 text-sm font-bold text-white transition-colors hover:bg-[#6d28d9] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {booking ? "Requesting..." : "Request booking"}
            </button>
          </form>
        </DialogContent>
      </Dialog>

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
