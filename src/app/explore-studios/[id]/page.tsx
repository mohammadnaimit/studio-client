import {
  BadgeCheck,
  CircleCheck,
  MapPin,
  Share2,
  Shield,
  Star,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { WishlistButton } from "@/components/shared/wishlist-button";
import BookingCard from "@/components/studio-details/bookingCard";
import { StudioGallery } from "@/components/studio-details/studio-gallery";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { apiUrl } from "@/lib/api-url";
import { getTokenFromServer } from "@/lib/getTokenFromServer";

// navbar-এর usePathname কারণে blocking route — ডাটা আসা পর্যন্ত অপেক্ষা করে
export const instant = false;

const labelClass = "text-xs font-medium text-muted-foreground";
const valueClass = "mt-1.5 text-lg font-bold text-foreground";
const cardClass =
  "rounded-2xl border border-border bg-card p-6 shadow-sm dark:bg-[#161618]";

type StudioData = {
  title?: string;
  category?: string;
  location?: string;
  hourlyRate?: number | string;
  securityDeposit?: number | string;
  capacity?: number | string;
  overview?: string;
  imageUrl?: string;
  gallery?: string[];
  amenities?: string[] | string;
  hostName?: string;
  hostEmail?: string;
  rating?: number | string;
  reviewCount?: number;
  reviews?: {
    _id?: string;
    reviewerName?: string;
    rating?: number | string;
    comment?: string;
    createdAt?: string;
  }[];
};

const ExploreStudioDetailsPage = ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  return (
    <Suspense fallback={<DetailsSkeleton />}>
      <StudioDetails params={params} />
    </Suspense>
  );
};

// ডাটা আসার আগে যেকোনো দেখাবে
function DetailsSkeleton() {
  return (
    <div className="min-h-screen bg-[#f9fafb] py-10 dark:bg-[#101012]">
      <div className="mx-auto w-full max-w-6xl animate-pulse px-6">
        <div className="h-4 w-40 rounded-full bg-muted" />
        <div className="mt-4 h-10 w-2/3 rounded-xl bg-muted" />
        <div className="mt-6 aspect-[16/9] w-full rounded-2xl bg-muted" />
        <div className="mt-4 flex gap-3">
          <div className="h-20 w-28 rounded-xl bg-muted" />
          <div className="h-20 w-28 rounded-xl bg-muted" />
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <div className="h-28 rounded-2xl bg-muted" />
            <div className="h-44 rounded-2xl bg-muted" />
            <div className="h-44 rounded-2xl bg-muted" />
            <div className="h-28 rounded-2xl bg-muted" />
          </div>
          <div className="h-80 rounded-2xl bg-muted" />
        </div>
      </div>
    </div>
  );
}

const StudioDetails = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  let notFoundStudio = false;
  let loadError = false;
  let data: StudioData = {};
  try {
    
    const token = await getTokenFromServer();
    
    const res = await fetch(`${apiUrl}/studio/${id}`, {
      headers: { authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (res.status === 404) {
      notFoundStudio = true;
    } else if (!res.ok) {
      throw new Error(`Studio API returned ${res.status}`);
    } else {
      data = await res.json();
    }
  } catch (error) {
    console.error("Could not load studio details:", error);
    loadError = true;
  }
  if (notFoundStudio) notFound();
  if (loadError) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
        <h1 className="text-2xl font-bold text-foreground">
          Studio details could not be loaded
        </h1>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          The studio service is temporarily unavailable. Please try again later.
        </p>
        <Link
          href="/explore-studios"
          className="mt-5 rounded-lg bg-[#7c3aed] px-5 py-3 text-sm font-bold text-white hover:bg-[#6d28d9]"
        >
          Back to studios
        </Link>
      </div>
    );
  }

  const title = data.title || "Untitled Studio";
  const category = data.category || "Studio";
  const location = data.location || "Location not specified";
  const hourlyRate = data.hourlyRate ?? 0;
  const securityDeposit = data.securityDeposit ?? 0;
  const capacity = data.capacity ?? 0;
  const overview =
    data.overview ||
    "A fully equipped creative workspace ready for your next production.";
  const image =
    data.imageUrl ||
    "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200";
  const gallery = [
    ...new Set(
      [data.imageUrl, ...(data.gallery || [])].filter((url): url is string =>
        Boolean(url),
      ),
    ),
  ];
  if (gallery.length === 0) gallery.push(image);

  // amenities অ্যারে বা স্ট্রিং — দুটোই চলবে
  const amenities: string[] = Array.isArray(data.amenities)
    ? data.amenities
    : String(data.amenities || "")
        .split(",")
        .map((item: string) => item.trim())
        .filter(Boolean);
  if (amenities.length === 0) {
    amenities.push("High-Speed Gigabit WiFi");
  }

  return (
    <div className="min-h-screen bg-[#f9fafb] py-10 dark:bg-[#101012]">
      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Title row */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#7c3aed]/10 px-3 py-1 text-xs font-bold text-[#7c3aed] dark:bg-[#7c3aed]/20 dark:text-[#a78bfa]">
                {category}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-4 text-[#7c3aed]" />
                {location}
              </span>
            </div>
            <h1 className="mt-3 text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl">
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-[#f9fafb] dark:hover:bg-[#1a1a1d]"
            >
              <Share2 className="size-4" />
              Share
            </button>
            <WishlistButton
              withLabel
              studio={{
                _id: id,
                title,
                location,
                imageUrl: data.imageUrl,
                hourlyRate,
                securityDeposit,
                category,
              }}
            />
          </div>
        </div>

        <StudioGallery title={title} images={gallery} />

        {/* Content + booking */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 rounded-2xl border border-border bg-card p-6 shadow-sm dark:bg-[#161618] sm:grid-cols-4">
              <div>
                <p className={labelClass}>Hourly Rate</p>
                <p className="mt-1.5 text-lg font-bold text-[#7c3aed]">
                  ${hourlyRate}/hr
                </p>
              </div>
              <div>
                <p className={labelClass}>Security Deposit</p>
                <p className={valueClass}>${securityDeposit}</p>
              </div>
              <div>
                <p className={labelClass}>Max Capacity</p>
                <p className={valueClass}>{capacity} people</p>
              </div>
              <div>
                <p className={labelClass}>Client Rating</p>
                <p className={`${valueClass} flex items-center gap-1.5`}>
                  <Star className="size-4 fill-amber-400 text-amber-400" />
                  {data.rating ? Number(data.rating).toFixed(1) : "New"}
                  {data.reviewCount !== undefined && (
                    <span className="text-sm font-normal">
                      ({data.reviewCount})
                    </span>
                  )}
                </p>
              </div>
            </div>

            {/* Overview */}
            <div className={cardClass}>
              <h2 className="text-xl font-bold text-foreground">
                Workspace Overview
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {overview}
              </p>
            </div>

            {/* Amenities */}
            <div className={cardClass}>
              <h2 className="text-xl font-bold text-foreground">
                Equipment &amp; Amenities
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {amenities.map((item) => (
                  <p
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-foreground"
                  >
                    <CircleCheck className="size-4.5 shrink-0 text-emerald-500" />
                    {item}
                  </p>
                ))}
              </div>
            </div>

            <div className={cardClass}>
              <h2 className="text-xl font-bold text-foreground">
                Creator Reviews
              </h2>
              {data.reviews?.length ? (
                <div className="mt-4 space-y-4">
                  {data.reviews.map((review, index) => (
                    <article
                      key={review._id || `${review.reviewerName}-${index}`}
                      className="border-t border-border pt-4 first:border-0 first:pt-0"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-semibold text-foreground">
                          {review.reviewerName || "StudioSpace creator"}
                        </p>
                        {review.rating !== undefined && (
                          <span className="flex items-center gap-1 text-sm font-bold text-foreground">
                            <Star className="size-4 fill-amber-400 text-amber-400" />
                            {Number(review.rating).toFixed(1)}
                          </span>
                        )}
                      </div>
                      {review.comment && (
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {review.comment}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm text-muted-foreground">
                  This studio has no creator reviews yet.
                </p>
              )}
            </div>

            {/* Host */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm dark:bg-[#161618]">
              <div className="flex items-center gap-4">
                <div className="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-[#7c3aed] to-[#a78bfa] text-base font-bold text-white">
                  {(data.hostName || "S")[0].toUpperCase()}
                </div>
                <div>
                  <p className="flex flex-wrap items-center gap-2 text-base font-bold text-foreground">
                    Hosted by {data.hostName || "StudioSpace Host"}
                    <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                      <BadgeCheck className="size-3" />
                      Verified Host
                    </span>
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    Contact: {data.hostEmail || "host@studiospace.io"}
                  </p>
                </div>
              </div>
              <p className="flex items-center gap-2 rounded-full bg-[#f9fafb] px-4 py-2 text-xs font-semibold text-muted-foreground dark:bg-[#101012]">
                <Shield className="size-4 text-[#7c3aed]" />
                Protected by StudioSpace Host Guarantee
              </p>
            </div>
          </div>

          {/* Booking card */}
          <BookingCard studio={{ ...data, _id: id }} />
        </div>
      </div>
    </div>
  );
};

export default ExploreStudioDetailsPage;
