import {
  ArrowRight,
  CalendarCheck2,
  Clapperboard,
  UsersRound,
} from "lucide-react";
import Link from "next/link";

const highlights = [
  {
    icon: Clapperboard,
    title: "Spaces for every kind of project",
    description:
      "Find photo studios, sound stages, podcast rooms, music suites, and creative workshops.",
  },
  {
    icon: CalendarCheck2,
    title: "Plan with clear details",
    description:
      "Compare hourly rates, amenities, and available booking times before you reserve.",
  },
  {
    icon: UsersRound,
    title: "Made for creators and hosts",
    description:
      "Discover a space for your next idea or share your own studio with the creative community.",
  },
];

export function AboutPreview() {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="text-xs font-bold tracking-[0.14em] text-[#7c3aed] uppercase dark:text-[#a78bfa]">
            About StudioSpace
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Your next creative project deserves the right space.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            StudioSpace brings creators and independent studio hosts together.
            Explore distinctive workspaces, compare the details that matter, and
            book time that fits your production.
          </p>
          <Link
            href="/about"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#7c3aed] transition-colors hover:text-[#6d28d9] dark:text-[#a78bfa] dark:hover:text-[#c4b5fd]"
          >
            Learn more about StudioSpace
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {highlights.map((highlight, index) => (
            <article
              key={highlight.title}
              className={`rounded-2xl border border-border bg-card p-5 shadow-sm ${
                index === 0 ? "sm:col-span-2" : ""
              }`}
            >
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#f3e8ff] text-[#7c3aed] dark:bg-[#7c3aed]/15 dark:text-[#a78bfa]">
                <highlight.icon className="size-5" />
              </span>
              <h3 className="mt-4 text-base font-bold text-foreground">
                {highlight.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {highlight.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
