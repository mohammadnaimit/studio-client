"use client";

import { cn } from "cn";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "@/components/ui/toast";
import {
  isInWishlist,
  subscribeWishlist,
  toggleWishlist,
  type WishlistItem,
} from "@/lib/wishlist";

type WishlistButtonProps = {
  studio: WishlistItem;
  className?: string;
  /** text সহ বড় বাটন (detail page) — শুধু icon হলে className দিয়ে সাজানো যায় */
  withLabel?: boolean;
  label?: string;
};

export function WishlistButton({
  studio,
  className,
  withLabel = false,
  label = "Wishlist",
}: WishlistButtonProps) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(isInWishlist(studio._id));
    return subscribeWishlist(() => setSaved(isInWishlist(studio._id)));
  }, [studio._id]);

  const handleClick = () => {
    if (!studio._id) return;
    const added = toggleWishlist(studio);
    setSaved(added);
    toast.add({
      type: added ? "success" : "info",
      title: added ? "Saved to wishlist" : "Removed from wishlist",
      description: studio.title || "Untitled Studio",
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
      aria-pressed={saved}
      className={cn(
        "transition-colors",
        saved
          ? "text-[#7c3aed]"
          : "text-neutral-600 hover:text-[#7c3aed] dark:text-neutral-300",
        withLabel &&
          "flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold shadow-sm hover:bg-[#f9fafb] dark:hover:bg-[#1a1a1d]",
        className,
      )}
    >
      <Heart className={cn("size-4", saved && "fill-current")} />
      {withLabel && <span className="text-foreground">{label}</span>}
    </button>
  );
}
