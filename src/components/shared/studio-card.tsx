import { ArrowRight, Clapperboard, MapPin, Star, Users } from "lucide-react";
import Link from "next/link";
import { WishlistButton } from "@/components/shared/wishlist-button";
import { Button } from "@/components/ui/button";

export type Studio = {
  _id?: string;
  title?: string;
  category?: string;
  capacity?: string | number;
  hourlyRate?: string | number;
  securityDeposit?: string | number;
  location?: string;
  imageUrl?: string;
  overview?: string;
  amenities?: string[] | string;
  hostName?: string;
  hostEmail?: string;
  ownerEmail?: string;
  rating?: string | number;
  openingTime?: string;
  closingTime?: string;
};

export function StudioCard({ studio }: { studio: Studio }) {
  const title = studio.title || "Untitled Studio";
  const description =
    studio.overview ||
    "A fully equipped creative workspace ready for your next production.";

  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        {studio.imageUrl ? (
          // biome-ignore lint/performance/noImgElement: dynamic backend URL, next/image needs remote pattern config
          <img
            src={studio.imageUrl}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#7c3aed] to-[#a78bfa]">
            <Clapperboard className="size-10 text-white/80" />
          </div>
        )}

        {/* Category badge */}
        {studio.category && (
          <span className="absolute top-3 left-3 rounded-full bg-[#7c3aed]/85 px-3 py-1 text-xs font-bold text-white shadow-md backdrop-blur">
            {studio.category}
          </span>
        )}

        {/* Favorite */}
        {studio._id && (
          <div className="absolute top-3 right-3 rounded-full bg-black/50 p-2 shadow-md backdrop-blur">
            <WishlistButton
              studio={{
                _id: studio._id,
                title: studio.title,
                location: studio.location,
                imageUrl: studio.imageUrl,
                hourlyRate: studio.hourlyRate,
                securityDeposit: studio.securityDeposit,
                category: studio.category,
              }}
              className="p-0 text-white hover:text-[#7c3aed] dark:text-white"
            />
          </div>
        )}

        {/* Price */}
        <span className="absolute bottom-3 left-3 rounded-full bg-black/80 px-3 py-1.5 text-sm font-bold text-white backdrop-blur">
          ${studio.hourlyRate ?? 0}
          <span className="ml-1 font-normal text-neutral-300">/ hr</span>
        </span>

        {/* Rating */}
        <span className="absolute right-3 bottom-3 flex items-center gap-1 rounded-full bg-black/80 px-2.5 py-1.5 text-xs font-bold text-white backdrop-blur">
          <Star className="size-3.5 fill-amber-400 text-amber-400" />
          {studio.rating ? Number(studio.rating).toFixed(1) : "New"}
        </span>
      </div>

      {/* Body */}
      <div className="p-5">
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="size-4 shrink-0 text-[#7c3aed]" />
          <span className="truncate">
            {studio.location || "Location not specified"}
          </span>
        </p>

        <h3 className="mt-2 truncate text-lg font-bold text-foreground">
          {title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Users className="size-4" />
            Up to {studio.capacity ?? 0} creators
          </span>
          <span>
            Deposit:{" "}
            <span className="font-semibold text-foreground">
              ${studio.securityDeposit ?? 0}
            </span>
          </span>
        </div>

        {studio._id ? (
          <Button
            type="button"
            nativeButton={false}
            className="mt-4 h-11 w-full gap-2 rounded-xl bg-neutral-900 text-sm font-semibold text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
            render={<Link href={`/explore-studios/${studio._id}`} />}
          >
            View Details
            <ArrowRight className="size-4" />
          </Button>
        ) : (
          <Button
            type="button"
            className="mt-4 h-11 w-full gap-2 rounded-xl bg-neutral-900 text-sm font-semibold text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            View Details
            <ArrowRight className="size-4" />
          </Button>
        )}
      </div>
    </article>
  );
}
