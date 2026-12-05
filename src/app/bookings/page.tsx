import { Calendar, MapPin } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { CancelBookingButton } from "@/components/bookings/cancel-booking-button";
import { apiUrl } from "@/lib/api-url";
import { getServerSession } from "@/lib/server-session";
import { getTokenFromServer } from "@/lib/getTokenFromServer";

// ব্যাকএন্ড থেকে প্রতিবার ফ্রেশ ডাটা — প্রিরেন্ডার নয়
export const instant = false;

const thClass =
  "px-6 py-4 text-left text-xs font-bold tracking-wider text-muted-foreground uppercase";

type Booking = {
  _id?: string;
  studioId?: string;
  title?: string;
  location?: string;
  imageUrl?: string;
  hourlyRate?: number | string;
  status?: string;
  bookedAt?: string;
  bookerEmail?: string;
};

const statusClass = (status: string) => {
  if (status === "Confirmed")
    return "bg-emerald-50 text-emerald-600 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-400 dark:ring-emerald-500/30";
  if (status === "Cancelled")
    return "bg-red-50 text-red-600 ring-red-200 dark:bg-red-500/15 dark:text-red-400 dark:ring-red-500/30";
  if (status === "Completed")
    return "bg-sky-50 text-sky-600 ring-sky-200 dark:bg-sky-500/15 dark:text-sky-400 dark:ring-sky-500/30";
  return "bg-amber-50 text-amber-600 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-400 dark:ring-amber-500/30";
};

const MyBookingsPage = async () => {
  const session = await getServerSession();
  if (!session) redirect("/sign-in?next=/bookings");

  const email = session.user.email.toLowerCase();
  let bookings: Booking[] = [];
  let loadError = false;
  try {
    const token = await getTokenFromServer();
    const res = await fetch(
      `${apiUrl}/bookings?bookerEmail=${encodeURIComponent(email)}`,
      {
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ bookerEmail: email }),
      },
    );
    if (!res.ok) throw new Error(`Booking API returned ${res.status}`);
    const text = await res.text();
    if (text) {
      const data = JSON.parse(text);
      if (Array.isArray(data)) {
        bookings = data.filter(
          (booking: Booking) => booking.bookerEmail?.toLowerCase() === email,
        );
      }
    }
  } catch (error) {
    console.error("Could not load bookings:", error);
    loadError = true;
  }

  return (
    <div className="min-h-screen bg-[#f9fafb] py-12 dark:bg-[#101012]">
      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Header */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#7c3aed]/10 px-3 py-1.5 text-xs font-bold tracking-[0.14em] text-[#7c3aed] uppercase dark:bg-[#7c3aed]/20 dark:text-[#a78bfa]">
            <Calendar className="size-3.5" />
            Booking History
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            My Bookings
          </h1>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Track your workspace reservations and their host approval status
          </p>
        </div>

        {/* Table */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-sm dark:bg-[#161618]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className={thClass}>Studio Space</th>
                  <th className={thClass}>Hourly Rate</th>
                  <th className={thClass}>Booked On</th>
                  <th className={thClass}>Status</th>
                  <th className={`${thClass} text-right`}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loadError ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-14 text-center text-sm text-red-600"
                    >
                      Bookings could not be loaded. Please try again later.
                    </td>
                  </tr>
                ) : bookings.length > 0 ? (
                  bookings.map((booking, index) => {
                    const status = booking.status || "Pending";
                    return (
                      <tr
                        key={booking._id || booking.studioId || index}
                        className="border-b border-border last:border-0 transition-colors hover:bg-[#f9fafb] dark:hover:bg-[#101012]"
                      >
                        {/* Studio Space */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                              {booking.imageUrl ? (
                                // biome-ignore lint/performance/noImgElement: dynamic backend URL
                                <img
                                  src={booking.imageUrl}
                                  alt={booking.title || "Studio"}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center">
                                  <Calendar className="size-5 text-muted-foreground" />
                                </div>
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="truncate font-bold text-foreground">
                                {booking.title || "Untitled Studio"}
                              </p>
                              <p className="mt-0.5 flex items-center gap-1 truncate text-sm text-muted-foreground">
                                <MapPin className="size-3.5 shrink-0 text-[#7c3aed]" />
                                {booking.location || "Location not specified"}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Hourly Rate */}
                        <td className="px-6 py-4 font-bold text-[#7c3aed]">
                          ${booking.hourlyRate ?? 0}/hr
                        </td>

                        {/* Booked On */}
                        <td className="px-6 py-4 text-foreground">
                          {booking.bookedAt
                            ? new Date(booking.bookedAt).toLocaleDateString(
                                "en-US",
                                {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                },
                              )
                            : "—"}
                        </td>

                        {/* Status */}
                        <td className="px-6 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ${statusClass(status)}`}
                          >
                            {status}
                          </span>
                        </td>

                        {/* Details */}
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-3">
                            {booking.studioId && (
                              <Link
                                href={`/explore-studios/${booking.studioId}`}
                                className="font-semibold text-[#7c3aed] transition-colors hover:underline"
                              >
                                View Studio
                              </Link>
                            )}
                            {status === "Pending" && booking._id && (
                              <CancelBookingButton bookingId={booking._id} />
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-14 text-center text-sm text-muted-foreground"
                    >
                      No bookings yet — open Explore Studios and book your first
                      workspace.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyBookingsPage;
