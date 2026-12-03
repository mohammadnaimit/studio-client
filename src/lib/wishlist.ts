export type WishlistItem = {
  _id: string;
  title?: string;
  location?: string;
  imageUrl?: string;
  hourlyRate?: number | string;
  securityDeposit?: number | string;
  category?: string;
};

const WISHLIST_KEY = "wishlist";

// ট্যাব জুড়ে একই সাথে আপডেট হয়ে যায় (card আর wishlist page)
const EVENT_NAME = "wishlist-changed";

export function getWishlist(): WishlistItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(WISHLIST_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isInWishlist(id: string): boolean {
  return getWishlist().some((item) => item._id === id);
}

export function toggleWishlist(item: WishlistItem): boolean {
  if (!item._id) return false;
  const current = getWishlist();
  const exists = current.some((entry) => entry._id === item._id);
  const next = exists
    ? current.filter((entry) => entry._id !== item._id)
    : [...current, item];
  save(next);
  return !exists;
}

export function removeFromWishlist(id: string): void {
  save(getWishlist().filter((item) => item._id !== id));
}

function save(items: WishlistItem[]): void {
  try {
    window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(EVENT_NAME));
  } catch {
    // storage বন্ধ থাকলে নীরবে থাকবে
  }
}

export function subscribeWishlist(callback: () => void): () => void {
  window.addEventListener(EVENT_NAME, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT_NAME, callback);
    window.removeEventListener("storage", callback);
  };
}
