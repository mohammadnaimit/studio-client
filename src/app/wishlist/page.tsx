"use client";

import { Heart, MapPin, Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { WishlistButton } from "@/components/shared/wishlist-button";
import { toast } from "@/components/ui/toast";
import {
  getWishlist,
  removeFromWishlist,
  subscribeWishlist,
  type WishlistItem,
} from "@/lib/wishlist";

const WishlistPage = () => {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => setItems(getWishlist());
    sync();
    setReady(true);
    return subscribeWishlist(sync);
  }, []);

  return (
    <div className="min-h-screen bg-[#f9fafb] py-12 dark:bg-[#101012]">
      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Header */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#7c3aed]/10 px-3 py-1.5 text-xs font-bold tracking-[0.14em] text-[#7c3aed] uppercase dark:bg-[#7c3aed]/20 dark:text-[#a78bfa]">
            <Heart className="size-3.5" />
            Saved Spaces
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Saved Wishlist
          </h1>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Workspaces you bookmarked for later — saved on this device
          </p>
        </div>

        {ready && items.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-border bg-card px-6 py-16 text-center shadow-sm dark:bg-[#161618]">
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#7c3aed]/10">
              <Heart className="size-6 text-[#7c3aed]" />
            </span>
            <p className="mt-4 font-bold text-foreground">
              No saved workspaces yet
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Tap the heart on any studio card to save it here.
            </p>
            <Link
              href="/explore-studios"
              className="mt-6 inline-flex h-11 items-center rounded-xl bg-[#7c3aed] px-6 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#6d28d9]"
            >
              Explore Studios
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((studio) => (
              <article
                key={studio._id}
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-[#161618]"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  {studio.imageUrl ? (
                    // biome-ignore lint/performance/noImgElement: dynamic backend URL
                    <img
                      src={studio.imageUrl}
                      alt={studio.title || "Studio"}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#7c3aed] to-[#a78bfa]">
                      <Heart className="size-8 text-white/80" />
                    </div>
                  )}

                  {studio.category && (
                    <span className="absolute top-3 left-3 rounded-full bg-[#7c3aed] px-3 py-1 text-xs font-bold text-white shadow-md">
                      {studio.category}
                    </span>
                  )}

                  <div className="absolute top-3 right-3 rounded-full bg-white/90 p-2 shadow-md backdrop-blur dark:bg-black/70">
                    <WishlistButton studio={studio} className="p-0" />
                  </div>

                  <span className="absolute bottom-3 left-3 rounded-full bg-black/80 px-3 py-1.5 text-sm font-bold text-white backdrop-blur">
                    ${studio.hourlyRate ?? 0}{" "}
                    <span className="font-normal text-neutral-300">/ hr</span>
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
                    {studio.title || "Untitled Studio"}
                  </h3>

                  <div className="mt-4 flex gap-2">
                    <Link
                      href={`/explore-studios/${studio._id}`}
                      className="flex h-10 flex-1 items-center justify-center rounded-xl bg-neutral-900 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
                    >
                      View Details
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        removeFromWishlist(studio._id);
                        toast.add({
                          type: "info",
                          title: "Removed from wishlist",
                          description: studio.title || "Untitled Studio",
                        });
                      }}
                      aria-label="Remove from wishlist"
                      className="flex size-10 items-center justify-center rounded-xl border border-border text-muted-foreground transition-colors hover:border-red-300 hover:text-red-600 dark:hover:border-red-500/40"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
