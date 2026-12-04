"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { toast } from "@/components/ui/toast";

export function CancelBookingButton({ bookingId }: { bookingId: string }) {
  const router = useRouter();
  const [cancelling, setCancelling] = useState(false);

  const cancelBooking = async () => {
    setCancelling(true);
    try {
      const response = await fetch(
        `http://localhost:8000/booking/${bookingId}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "Cancelled" }),
        },
      );
      if (!response.ok) {
        const details = await response.text();
        const message = details.trimStart().startsWith("<")
          ? `Booking API returned ${response.status}`
          : details;
        throw new Error(message || `Booking API returned ${response.status}`);
      }

      toast.add({
        type: "success",
        title: "Booking cancelled",
        description: "Your pending reservation has been cancelled.",
      });
      router.refresh();
    } catch (error) {
      toast.add({
        type: "error",
        title: "Could not cancel booking",
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setCancelling(false);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger className="text-sm font-semibold text-red-600 transition-colors hover:text-red-700 disabled:opacity-60">
        Cancel
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Cancel this booking?</AlertDialogTitle>
          <AlertDialogDescription>
            This will cancel your pending reservation. You cannot undo this
            action.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={cancelling}>
            Keep booking
          </AlertDialogCancel>
          <AlertDialogAction
            disabled={cancelling}
            onClick={cancelBooking}
            className="bg-red-600 text-white hover:bg-red-700"
          >
            {cancelling ? "Cancelling..." : "Cancel booking"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
