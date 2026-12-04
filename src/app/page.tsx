import { Suspense } from "react";
import { AboutPreview } from "@/components/home/about-preview";
import { Categories } from "@/components/home/categories";
import { FeaturedStudios } from "@/components/home/featured-studios";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";

export const instant = false;

export default function Home() {
  return (
    <div>
      <Hero />
      <Categories />
      <Suspense
        fallback={
          <section className="bg-background py-16 sm:py-20">
            <div className="mx-auto max-w-6xl animate-pulse px-6">
              <div className="h-9 w-72 rounded-lg bg-muted" />
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {["first", "second", "third"].map((item) => (
                  <div
                    key={item}
                    className="aspect-[4/3] rounded-2xl bg-muted"
                  />
                ))}
              </div>
            </div>
          </section>
        }
      >
        <FeaturedStudios />
      </Suspense>
      <HowItWorks />
      <AboutPreview />
    </div>
  );
}
