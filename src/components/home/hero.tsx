"use client";

import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1920&q=80",
    badge: "Next-Gen Creative Studios",
    title: ["Reserve Production", "Spaces Built for", "Visionary Creators"],
    description:
      "Step into pre-rigged cyclorama soundstages, 4K multi-cam podcast lounges, and Dolby Atmos mixing suites across the continent.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1920&q=80",
    badge: "4K Podcast Lounges",
    title: ["Press Record in", "Fully Rigged", "Podcast Lounges"],
    description:
      "Broadcast-ready acoustics, multi-camera rigs, and instant engineering support — walk in with your guests and start rolling.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1920&q=80",
    badge: "Dolby Atmos Mix Suites",
    title: ["Mix Beyond", "Stereo in", "Immersive Suites"],
    description:
      "Tuned monitoring rooms, analog outboard chains, and certified engineers booked by the hour whenever inspiration strikes.",
  },
];

export function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index: number) =>
    setActive((index + slides.length) % slides.length);

  const slide = slides[active];

  return (
    <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-neutral-950 text-white">
      {/* Slide backgrounds */}
      {slides.map((item, index) => (
        <div
          key={item.image}
          aria-hidden="true"
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${
            index === active ? "opacity-100" : "opacity-0"
          }`}
          style={{ backgroundImage: `url(${item.image})` }}
        />
      ))}

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />

      {/* Arrows */}
      <button
        type="button"
        onClick={() => goTo(active - 1)}
        aria-label="Previous slide"
        className="absolute top-1/2 left-4 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white transition-colors hover:bg-black/70 sm:flex"
      >
        <ChevronLeft className="size-5" />
      </button>
      <button
        type="button"
        onClick={() => goTo(active + 1)}
        aria-label="Next slide"
        className="absolute top-1/2 right-4 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white transition-colors hover:bg-black/70 sm:flex"
      >
        <ChevronRight className="size-5" />
      </button>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24 sm:py-28">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#a78bfa] uppercase backdrop-blur">
            <Sparkles className="size-3.5" />
            {slide.badge}
          </span>

          <h1 className="mt-6 text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            {slide.title.map((line, index) => (
              <span
                key={line}
                className={
                  index === slide.title.length - 1 ? "text-[#8b5cf6]" : ""
                }
              >
                {line}
                {index < slide.title.length - 1 ? <br /> : null}
              </span>
            ))}
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            {slide.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              render={<Link href="/explore-studios" />}
              nativeButton={false}
              className="h-11 gap-2 rounded-lg bg-[#7c3aed] px-6 text-sm font-semibold text-white shadow-lg shadow-[#7c3aed]/30 hover:bg-[#6d28d9]"
            >
              Explore All Studios
              <ArrowRight className="size-4" />
            </Button>
            <Button
              render={<Link href="/add-studio" />}
              nativeButton={false}
              variant="outline"
              className="h-11 rounded-lg border-white/25 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur hover:bg-white/20 hover:text-white dark:border-white/25 dark:bg-white/10 dark:hover:bg-white/20"
            >
              Host Your Space
            </Button>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
        {slides.map((item, index) => (
          <button
            key={item.image}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === active}
            className={`h-2 rounded-full transition-all ${
              index === active
                ? "w-6 bg-[#7c3aed]"
                : "w-2 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
