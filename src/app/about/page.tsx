import {
  Headphones,
  KeyRound,
  type LucideIcon,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us — StudioSpace",
  description:
    "How StudioSpace keeps hosts and creators safe with identity verification, $1,000,000 liability protection, equipment safeguards, and 24/7 production support.",
};

type ProtectionItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const protectionItems: ProtectionItem[] = [
  {
    title: "$1,000,000 Host Liability Protection",
    description:
      "Comprehensive property and stage damage coverage backed by top-tier creative insurance underwriters for every booking.",
    icon: ShieldCheck,
  },
  {
    title: "Identity & Professional Verification",
    description:
      "Every studio host and booking creator undergoes rigorous ID and portfolio verification to ensure professional workspace safety.",
    icon: UserCheck,
  },
  {
    title: "Production Equipment Safeguard",
    description:
      "High-value cinema lenses, vintage microphones, and lighting grids are protected with itemized check-in/out protocols.",
    icon: KeyRound,
  },
  {
    title: "24/7 Dedicated Production Concierge",
    description:
      "Direct on-call dispatch assistance for technical access, power hookups, acoustic calibration, and emergency reschedules.",
    icon: Headphones,
  },
];

export default function AboutPage() {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* Left copy */}
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#7c3aed] uppercase dark:text-[#a78bfa]">
              Trust, Safety &amp; Peace of Mind
            </p>
            <h2 className="mt-4 text-3xl leading-[1.15] font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
              Built on Uncompromising Protection for Both Hosts &amp; Creators
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              We understand creative production is unpredictable. StudioSpace
              provides enterprise-grade safety umbrellas, verified host
              guarantees, and around-the-clock technical support so you can
              focus entirely on craft.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                render={<Link href="/add-studio" />}
                nativeButton={false}
                className="h-11 rounded-lg bg-[#7c3aed] px-6 text-sm font-semibold text-white shadow-lg shadow-[#7c3aed]/30 hover:bg-[#6d28d9]"
              >
                Become a Verified Host
              </Button>
              <Button
                render={<Link href="/explore-studios" />}
                nativeButton={false}
                variant="outline"
                className="h-11 rounded-lg border-border bg-background px-6 text-sm font-semibold text-foreground hover:bg-muted"
              >
                Browse Protected Spaces
              </Button>
            </div>
          </div>

          {/* Right cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {protectionItems.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#7c3aed]/40 hover:shadow-md"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#f3e8ff] text-[#7c3aed]">
                  <item.icon className="size-5" />
                </span>
                <h3 className="mt-5 text-base leading-snug font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
