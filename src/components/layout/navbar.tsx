"use client";

import { cn } from "cn";
import {
  Aperture,
  Bookmark,
  Calendar,
  ChevronDown,
  CirclePlus,
  Heart,
  LogOut,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/explore-studios", label: "Explore Studios" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/about", label: "About Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [hash, setHash] = useState("");
  const [user, setUser] = useState<string | null>(null);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  // session যাচাই চলাকালীন Sign In/Register দেখানো হয় না (reload-এ flash হয় না)
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    const loadUser = async () => {
      try {
        // Google/Email সাইন-ইন — আসল auth session থেকে
        const { data } = await authClient.getSession();
        if (data?.user) {
          setUser(data.user.name || data.user.email.split("@")[0]);
          setAvatar(data.user.image || null);
          setEmail(data.user.email);
          return;
        }
      } catch {
        // session নেই — localStorage fallback দেখবে
      }
      try {
        setUser(localStorage.getItem("user"));
      } catch {
        // ignore storage errors
      }
    };
    loadUser().finally(() => setAuthReady(true));
  }, []);

  useEffect(() => {
    setHash(pathname === "/" ? window.location.hash : "");
  }, [pathname]);

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" && hash === "";
    if (href.startsWith("/#")) {
      return pathname === "/" && hash === href.slice(1);
    }
    return pathname === href;
  };
  const handleNavClick = (href: string) => {
    if (!href.startsWith("/#")) window.scrollTo(0, 0);
    setHash(href.startsWith("/#") ? href.slice(1) : "");
    setMobileOpen(false);
  };

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  };
  const handleSignOut = () => {
    authClient.signOut();
    try {
      localStorage.removeItem("user");
    } catch {
      // ignore storage errors
    }
    setUser(null);
    setAvatar(null);
    setEmail(null);
    setMenuOpen(false);
    toast.add({
      type: "success",
      title: "Signed out",
      description: "You have been signed out successfully.",
    });
  };

  const userMenu = user && (
    <div className="relative">
      <button
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-expanded={menuOpen}
        aria-label="Account menu"
        className="flex items-center gap-2 rounded-full border border-border py-1 pr-3 pl-1 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
      >
        {avatar ? (
          // biome-ignore lint/performance/noImgElement: dynamic profile photo
          <img
            src={avatar}
            alt={user}
            className="size-8 rounded-full object-cover"
          />
        ) : (
          <span className="flex size-8 items-center justify-center rounded-full bg-[#7c3aed] text-xs font-bold text-white">
            {user.charAt(0).toUpperCase()}
          </span>
        )}
        <ChevronDown
          className={cn(
            "size-4 text-muted-foreground transition-transform",
            menuOpen && "rotate-180",
          )}
        />
      </button>
      {menuOpen && (
        <>
          {/* biome-ignore lint/a11y/noStaticElementInteractions: click-outside দিয়ে মেনু বন্ধ */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setMenuOpen(false)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setMenuOpen(false);
            }}
          />
          <div className="absolute right-0 top-full z-50 mt-2 w-60 rounded-xl border border-border bg-background p-1 shadow-lg">
            {/* Signed in as */}
            <div className="px-3 py-2.5">
              <p className="text-xs text-muted-foreground">Signed in as</p>
              <p className="truncate text-sm font-bold text-foreground">
                {user}
              </p>
              {email && (
                <p className="truncate text-xs text-muted-foreground">
                  {email}
                </p>
              )}
            </div>
            <div className="mx-2 border-t border-border" />
            <Link
              href="/add-studio"
              onClick={() => setMenuOpen(false)}
              className="mt-1 flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-[#7c3aed] transition-colors hover:bg-[#f3e8ff] dark:hover:bg-[#7c3aed]/10"
            >
              <CirclePlus className="size-4" />
              Add New Studio
            </Link>
            <Link
              href="/my-studio-listings"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Bookmark className="size-4" />
              My Studio Listings
            </Link>
            <Link
              href="/bookings"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Calendar className="size-4" />
              My Bookings
            </Link>
            <Link
              href="/wishlist"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Heart className="size-4" />
              Saved Wishlist
            </Link>
            <div className="mx-2 border-t border-border" />
            <button
              type="button"
              onClick={handleSignOut}
              className="mt-1 flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
            >
              <LogOut className="size-4" />
              Sign Out
            </button>
          </div>
        </>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-[72px] w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="relative flex size-10 items-center justify-center rounded-xl bg-[#7c3aed]">
            <Aperture className="size-5 text-white" strokeWidth={2.2} />
            <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-emerald-500 ring-2 ring-background" />
          </span>
          <span className="flex flex-col">
            <span className="text-[17px] leading-tight font-bold tracking-tight">
              <span className="text-foreground">Studio</span>
              <span className="text-[#7c3aed]">Space</span>
            </span>
            <span className="text-[9px] leading-tight font-medium tracking-[0.18em] text-muted-foreground uppercase">
              Creative Marketplace
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-[#f3e8ff] text-[#7c3aed]"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="hidden items-center gap-2 md:flex">
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="size-9 rounded-full border-border bg-transparent text-muted-foreground hover:text-foreground"
          >
            {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>
          {authReady ? (
            user ? (
              userMenu
            ) : (
              <>
                <Button
                  variant="ghost"
                  render={<Link href="/sign-in" />}
                  nativeButton={false}
                  className="h-9 px-3 text-muted-foreground hover:text-foreground"
                >
                  Sign In
                </Button>
                <Button
                  render={<Link href="/register" />}
                  nativeButton={false}
                  className="h-9 rounded-lg bg-[#7c3aed] px-5 font-semibold text-white shadow-sm hover:bg-[#6d28d9]"
                >
                  Register
                </Button>
              </>
            )
          ) : (
            // session যাচাই চলাকালীন খালি জায়গা — reload-এ Sign In flash হবে না
            <span className="h-9 w-36" aria-hidden="true" />
          )}
        </div>

        {/* Mobile toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="size-9 rounded-full border-border bg-transparent text-muted-foreground"
          >
            {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>
          {authReady && userMenu}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="size-9"
          >
            {mobileOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-[#f3e8ff] text-[#7c3aed]"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          {authReady && !user && (
            <div className="mt-3 flex items-center gap-2 border-t border-border pt-3">
              <Button
                variant="ghost"
                render={<Link href="/sign-in" />}
                nativeButton={false}
                className="h-9 flex-1 text-muted-foreground"
              >
                Sign In
              </Button>
              <Button
                render={<Link href="/register" />}
                nativeButton={false}
                className="h-9 flex-1 rounded-lg bg-[#7c3aed] font-semibold text-white hover:bg-[#6d28d9]"
              >
                Register
              </Button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
