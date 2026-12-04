"use client";

import { ArrowRight, BadgeCheck, Heart, Mail, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { type FormEvent, type SVGProps, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";

const guarantees = [
  {
    icon: ShieldCheck,
    title: "Host Guarantee",
    description: "Comprehensive liability & gear protection",
  },
  {
    icon: BadgeCheck,
    title: "Verified Workspaces",
    description: "Inspected acoustics, power, & gear",
  },
  {
    icon: Heart,
    title: "Creator First",
    description: "Zero hidden fees, transparent booking",
  },
];

const exploreLinks = [
  { label: "All Workspaces", href: "/explore-studios" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Host Your Studio", href: "/add-studio" },
  { label: "Booking History", href: "/bookings" },
];

const categoryLinks = [
  { label: "Photo Studios", href: "/studios?category=Photo%20Studio" },
  { label: "Cinema & Sound Stages", href: "/studios?category=Sound%20Stage" },
  { label: "Podcast Lounges", href: "/studios?category=Podcast%20Room" },
  { label: "Music & Dolby Suites", href: "/studios?category=Music%20Suite" },
  {
    label: "Art & Ceramic Workshops",
    href: "/studios?category=Art%20Workshop",
  },
];

function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

function YoutubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2C0 8.09 0 12 0 12s0 3.91.5 5.8a3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14C24 15.91 24 12 24 12s0-3.91-.5-5.8M9.55 15.57V8.43L15.82 12z" />
    </svg>
  );
}

const socialLinks = [
  { label: "X", href: "https://x.com", icon: XIcon },
  { label: "Instagram", href: "https://instagram.com", icon: InstagramIcon },
  { label: "YouTube", href: "https://youtube.com", icon: YoutubeIcon },
  { label: "Facebook", href: "https://facebook.com", icon: FacebookIcon },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) {
      toast.add({
        type: "warning",
        title: "Email required",
        description: "Please enter your email address to subscribe.",
      });
      return;
    }
    setSubscribed(true);
    setEmail("");
    toast.add({
      type: "success",
      title: "Subscribed!",
      description: "Thanks for joining our creator newsletter.",
    });
  };

  return (
    <footer className="mt-auto">
      {/* Trust strip */}
      <div className="border-t border-border bg-[#f9fafb] dark:bg-[#101012]">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 sm:grid-cols-2 lg:grid-cols-3">
          {guarantees.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#f3e8ff] text-[#7c3aed]">
                <item.icon className="size-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div className="border-t border-border bg-background">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 lg:grid-cols-[1.7fr_1fr_1fr_1.2fr]">
          {/* Brand + newsletter */}
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-[#7c3aed]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  className="size-5"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="3.2" />
                  <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
                </svg>
              </span>
              <span className="text-lg font-bold tracking-tight">
                <span className="text-foreground">Studio</span>
                <span className="text-[#7c3aed]">Space</span>
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              StudioSpace is the premier peer-to-peer workspace sharing
              marketplace connecting filmmakers, photographers, musicians, and
              creators with world-class production facilities.
            </p>

            <p className="mt-8 text-xs font-bold tracking-wide text-foreground uppercase">
              Join our creator newsletter
            </p>
            <form
              onSubmit={handleSubmit}
              className="mt-3 flex items-center gap-2"
            >
              <div className="relative flex-1">
                <Mail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="mdnaimshamim@gmail.com"
                  aria-label="Email address"
                  className="h-11 rounded-lg border-input bg-background pl-9 md:text-sm"
                />
              </div>
              <Button
                type="submit"
                aria-label="Subscribe"
                className="size-11 shrink-0 rounded-lg bg-[#7c3aed] p-0 text-white hover:bg-[#6d28d9]"
              >
                <ArrowRight className="size-4" />
              </Button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs text-[#7c3aed] dark:text-[#a78bfa]">
                Thanks for subscribing!
              </p>
            )}
          </div>

          {/* Explore */}
          <nav>
            <p className="text-xs font-bold tracking-wide text-foreground uppercase">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-[#7c3aed] dark:hover:text-[#a78bfa]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Categories */}
          <nav>
            <p className="text-xs font-bold tracking-wide text-foreground uppercase">
              Categories
            </p>
            <ul className="mt-4 space-y-2.5">
              {categoryLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-[#7c3aed] dark:hover:text-[#a78bfa]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <div>
            <p className="text-xs font-bold tracking-wide text-foreground uppercase">
              Connect with us
            </p>
            <div className="mt-4 flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-[#7c3aed] hover:text-[#7c3aed] dark:hover:text-[#a78bfa]"
                >
                  <social.icon className="size-4" />
                </a>
              ))}
            </div>
            <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
              Need assistance? Email support:{" "}
              <a
                href="mailto:mdnaimshamim@gmail.com"
                className="font-medium text-foreground transition-colors hover:text-[#7c3aed] dark:hover:text-[#a78bfa]"
              >
                mdnaimshamim@gmail.com
              </a>
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-muted-foreground sm:flex-row">
            <p>© 2026 StudioSpace. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <Link
                href="/terms"
                className="transition-colors hover:text-[#7c3aed] dark:hover:text-[#a78bfa]"
              >
                Terms of Service
              </Link>
              <Link
                href="/privacy"
                className="transition-colors hover:text-[#7c3aed] dark:hover:text-[#a78bfa]"
              >
                Privacy Policy
              </Link>
              <Link
                href="/cancellation"
                className="transition-colors hover:text-[#7c3aed] dark:hover:text-[#a78bfa]"
              >
                Cancellation Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
