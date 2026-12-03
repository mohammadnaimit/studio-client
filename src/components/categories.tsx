import { cn } from "cn";
import {
  ArrowRight,
  AudioLines,
  Camera,
  Clapperboard,
  type LucideIcon,
  Mic,
  Palette,
} from "lucide-react";
import Link from "next/link";

type Category = {
  title: string;
  /** explore page-এ যে category value দিয়ে filter হয় */
  value: string;
  description: string;
  count: string;
  icon: LucideIcon;
  iconBg: string;
  iconFg: string;
};

const categories: Category[] = [
  {
    title: "Photo Studios",
    value: "Photo Studio",
    description:
      "Cyclorama walls, natural daylight lofts, and pro foto lighting setups.",
    count: "24+ Spaces",
    icon: Camera,
    iconBg: "bg-[#e0f2fe]",
    iconFg: "text-[#0ea5e9]",
  },
  {
    title: "Sound Stages",
    value: "Sound Stage",
    description:
      "Acoustic blackboxes, green screens, camlock power, and drive-in access.",
    count: "16+ Spaces",
    icon: Clapperboard,
    iconBg: "bg-[#f3e8ff]",
    iconFg: "text-[#8b5cf6]",
  },
  {
    title: "Podcast Rooms",
    value: "Podcast Room",
    description:
      "Turnkey audio/video recording with multi-cam 4K switchers and Shure mics.",
    count: "19+ Spaces",
    icon: Mic,
    iconBg: "bg-[#dcfce7]",
    iconFg: "text-[#22c55e]",
  },
  {
    title: "Music Suites",
    value: "Music Suite",
    description:
      "Dolby Atmos monitoring, analog consoles, vocal booths, and live rooms.",
    count: "14+ Spaces",
    icon: AudioLines,
    iconBg: "bg-[#fef3c7]",
    iconFg: "text-[#f59e0b]",
  },
  {
    title: "Art Workshops",
    value: "Art Workshop",
    description:
      "Ceramic kilns, pottery wheels, printmaking presses, and raw maker space.",
    count: "11+ Spaces",
    icon: Palette,
    iconBg: "bg-[#fce7f3]",
    iconFg: "text-[#ec4899]",
  },
];

export function Categories() {
  return (
    <section className="bg-[#f9fafb] py-16 dark:bg-[#101012] sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Heading */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#7c3aed] uppercase dark:text-[#a78bfa]">
              Curated Production Categories
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Browse by Creative Discipline
            </h2>
          </div>
          <Link
            href="/explore-studios"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#7c3aed] transition-colors hover:text-[#6d28d9] dark:text-[#a78bfa] dark:hover:text-[#c4b5fd]"
          >
            Explore All Workspaces
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category) => (
            <Link
              key={category.title}
              href={`/explore-studios?category=${encodeURIComponent(
                category.value,
              )}`}
              className="group flex flex-col rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-[#7c3aed]/40 hover:shadow-md"
            >
              <span
                className={cn(
                  "flex size-11 items-center justify-center rounded-xl",
                  category.iconBg,
                )}
              >
                <category.icon className={cn("size-5", category.iconFg)} />
              </span>

              <h3 className="mt-5 text-base font-bold text-foreground">
                {category.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {category.description}
              </p>

              <div className="mt-auto flex items-center justify-between pt-6">
                <span className="text-xs font-medium text-muted-foreground">
                  {category.count}
                </span>
                <ArrowRight
                  className={cn(
                    "size-4 transition-transform group-hover:translate-x-1",
                    category.iconFg,
                  )}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
