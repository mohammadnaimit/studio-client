import { cn } from "cn";
import {
  ArrowRight,
  CalendarDays,
  type LucideIcon,
  Search,
  Sparkles,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import { Button } from "@/components/ui/button";

type Step = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  iconBg: string;
  iconFg: string;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Discover Spaces",
    description:
      "Filter verified cyc walls, podcast lounges, soundstages, and mixing suites by location, gear inventory, and creator reviews.",
    icon: Search,
    iconBg: "bg-[#fef3c7]",
    iconFg: "text-[#f59e0b]",
  },
  {
    number: "02",
    title: "Select Shoot Hours",
    description:
      "Inspect live calendar availability, choose precise hourly blocks, and review transparent breakdown rates with zero surprise fees.",
    icon: CalendarDays,
    iconBg: "bg-[#e0f2fe]",
    iconFg: "text-[#0ea5e9]",
  },
  {
    number: "03",
    title: "Book Instantly",
    description:
      "Lock in your reservation with double-booking collision prevention, instant host confirmation, and downloadable invoice vouchers.",
    icon: Zap,
    iconBg: "bg-[#dcfce7]",
    iconFg: "text-[#22c55e]",
  },
  {
    number: "04",
    title: "Create & Produce",
    description:
      "Arrive at the stage with verified access codes, plug into ready-calibrated equipment grids, and bring your vision to life.",
    icon: Sparkles,
    iconBg: "bg-[#f3e8ff]",
    iconFg: "text-[#8b5cf6]",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 bg-background py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.14em] text-[#7c3aed] uppercase dark:text-[#a78bfa]">
            Frictionless Booking
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            How StudioSpace Works
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Four simple steps from pre-production concept to rolling camera in
            world-class creative facilities.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-12 flex flex-col gap-5 lg:flex-row lg:items-stretch">
          {steps.map((step, index) => (
            <Fragment key={step.number}>
              <div className="flex flex-1 flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#7c3aed]/40 hover:shadow-md">
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={cn(
                      "flex size-12 shrink-0 items-center justify-center rounded-xl",
                      step.iconBg,
                    )}
                  >
                    <step.icon className={cn("size-5", step.iconFg)} />
                  </span>
                  <span className="text-3xl leading-none font-extrabold text-[#e5e7eb] dark:text-[#33333a]">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden shrink-0 items-center justify-center text-[#c9c9ce] dark:text-[#4a4a50] lg:flex"
                >
                  <ArrowRight className="size-5" />
                </span>
              )}
            </Fragment>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex justify-center">
          <Button
            render={<Link href="/explore-studios" />}
            nativeButton={false}
            className="h-12 gap-2 rounded-lg bg-[#7c3aed] px-7 text-sm font-semibold text-white shadow-lg shadow-[#7c3aed]/30 hover:bg-[#6d28d9]"
          >
            Start Exploring Workspaces
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
