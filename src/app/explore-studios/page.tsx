import { ArrowRight, Sparkles } from "lucide-react";
import { type Studio, StudioCard } from "@/components/studio-card";

// ব্যাকএন্ড থেকে প্রতিবার ফ্রেশ ডাটা নিতে হবে — প্রিরেন্ডার নয়
export const instant = false;

const ExploreStudiosPage = async () => {
  const res = await fetch("http://localhost:8000/studios");
  const data = await res.json();
  console.log(data);

  const studios: Studio[] = Array.isArray(data) ? data : [];

  return (
    <div className="min-h-screen bg-[#f9fafb] py-14 dark:bg-[#101012] sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Section header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#7c3aed] uppercase dark:text-[#a78bfa]">
              <Sparkles className="size-4" />
              Curated Selection — Worldwide Listings
            </p>
            <h1 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl">
              Featured Creative Workspaces
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Hand-inspected production facilities and studio suites top-rated
              by professional directors, producers, and audio engineers.
            </p>
          </div>

          <a
            href="/explore-studios"
            className="flex items-center gap-1.5 text-sm font-bold text-[#7c3aed] transition-colors hover:text-[#6d28d9] dark:text-[#a78bfa]"
          >
            View All Workspaces
            <ArrowRight className="size-4" />
          </a>
        </div>

        {/* Cards grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {studios.length > 0 ? (
            studios.map((studio) => (
              <StudioCard key={studio._id} studio={studio} />
            ))
          ) : (
            <p className="text-sm text-muted-foreground md:col-span-2 lg:col-span-3">
              No studios found — start by adding your first studio listing.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExploreStudiosPage;
