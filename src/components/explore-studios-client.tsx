"use client";

import { Search, RotateCcw, SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { type Studio, StudioCard } from "@/components/studio-card";
import { cn } from "cn";

// add-studio form-এর category list-এর সাথে মেলে
const categoryList = [
  "Photo Studio",
  "Sound Stage",
  "Podcast Room",
  "Music Suite",
  "Art Workshop",
];

const sortOptions = [
  { value: "newest", label: "Sort: Newest Listings" },
  { value: "price-asc", label: "Sort: Price: Low to High" },
  { value: "price-desc", label: "Sort: Price: High to Low" },
  { value: "title", label: "Sort: Title A–Z" },
];

const toNumber = (value: number | string | undefined) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

export function ExploreStudiosClient({ studios }: { studios: Studio[] }) {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [minRate, setMinRate] = useState("");
  const [maxRate, setMaxRate] = useState("");
  const [appliedRate, setAppliedRate] = useState<{
    min: number | null;
    max: number | null;
  }>({ min: null, max: null });
  const [sort, setSort] = useState("newest");

  // হোম পেজের category card থেকে ?category=... এলে সেটা select করে দেওয়া
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initial = params.get("category");
    if (!initial) return;
    const match = categoryList.find(
      (item) => item.toLowerCase() === initial.toLowerCase(),
    );
    if (match) setCategory(match);
  }, []);

  const applyRate = () => {
    const min = minRate.trim() === "" ? null : toNumber(minRate);
    const max = maxRate.trim() === "" ? null : toNumber(maxRate);
    setAppliedRate({ min, max });
  };

  const resetFilters = () => {
    setQuery("");
    setSubmittedQuery("");
    setCategory("All");
    setMinRate("");
    setMaxRate("");
    setAppliedRate({ min: null, max: null });
    setSort("newest");
    // URL থেকেও category param মুছে দেওয়া
    window.history.replaceState(null, "", window.location.pathname);
  };

  const selectCategory = (next: string) => {
    setCategory(next);
    // URL-এ লিখে রাখি, তাহলে refresh/শেয়ার করলেও selection থাকবে
    const url =
      next === "All"
        ? window.location.pathname
        : `${window.location.pathname}?category=${encodeURIComponent(next)}`;
    window.history.replaceState(null, "", url);
  };

  const filtered = useMemo(() => {
    const term = submittedQuery.trim().toLowerCase();
    let list = studios.filter((studio) => {
      if (category !== "All" && (studio.category || "") !== category) {
        return false;
      }
      const rate = toNumber(studio.hourlyRate);
      if (appliedRate.min !== null && rate < appliedRate.min) return false;
      if (appliedRate.max !== null && rate > appliedRate.max) return false;
      if (!term) return true;
      const haystack = [
        studio.title,
        studio.category,
        studio.location,
        studio.overview,
        studio.hostName,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(term);
    });

    if (sort === "price-asc") {
      list = [...list].sort(
        (a, b) => toNumber(a.hourlyRate) - toNumber(b.hourlyRate),
      );
    } else if (sort === "price-desc") {
      list = [...list].sort(
        (a, b) => toNumber(b.hourlyRate) - toNumber(a.hourlyRate),
      );
    } else if (sort === "title") {
      list = [...list].sort((a, b) =>
        (a.title || "").localeCompare(b.title || ""),
      );
    }
    return list;
  }, [studios, category, appliedRate, submittedQuery, sort]);

  const hasActiveFilters =
    category !== "All" || appliedRate.min !== null || appliedRate.max !== null;

  return (
    <div className="min-h-screen bg-[#f9fafb] py-14 dark:bg-[#101012] sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7c3aed]/10 px-3 py-1.5 text-xs font-bold tracking-[0.14em] text-[#7c3aed] uppercase dark:bg-[#7c3aed]/20 dark:text-[#a78bfa]">
              <SlidersHorizontal className="size-3.5" />
              Full Marketplace Catalog
            </span>
            <h1 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl">
              Explore Creative Studios
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Discover sound stages, photography cycloramas, podcast hubs, and
              mixing rooms
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-bold text-foreground">
              {filtered.length}
            </span>{" "}
            creative spaces
          </p>
        </div>

        {/* Search + filters */}
        <div className="mt-8 rounded-2xl border border-border bg-card p-4 shadow-sm dark:bg-[#161618] sm:p-5">
          {/* Search row */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmittedQuery(query);
            }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search studios by title, equipment, city..."
                aria-label="Search studios"
                className="h-11 w-full rounded-xl border border-border bg-background pr-4 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="h-11 shrink-0 rounded-xl bg-[#7c3aed] px-7 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#6d28d9]"
            >
              Search
            </button>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort studios"
              className="h-11 shrink-0 rounded-xl border border-border bg-background px-4 text-sm font-medium text-foreground focus:border-[#7c3aed] focus:outline-none"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </form>

          {/* Category + rate row */}
          <div className="mt-4 flex flex-col gap-4 border-t border-border pt-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Category chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 flex items-center gap-1.5 text-xs font-bold tracking-wide text-muted-foreground uppercase">
                <SlidersHorizontal className="size-3.5" />
                Category:
              </span>
              <button
                type="button"
                onClick={() => selectCategory("All")}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                  category === "All"
                    ? "bg-[#7c3aed] text-white shadow-sm"
                    : "border border-border bg-background text-muted-foreground hover:border-[#7c3aed]/40 hover:text-foreground",
                )}
              >
                All
              </button>
              {categoryList.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => selectCategory(item)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                    category === item
                      ? "bg-[#7c3aed] text-white shadow-sm"
                      : "border border-border bg-background text-muted-foreground hover:border-[#7c3aed]/40 hover:text-foreground",
                  )}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Rate range */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-bold tracking-wide text-muted-foreground uppercase">
                Rate:
              </span>
              <input
                type="number"
                min={0}
                value={minRate}
                onChange={(e) => setMinRate(e.target.value)}
                placeholder="Min $"
                aria-label="Minimum hourly rate"
                className="h-9 w-24 rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#7c3aed] focus:outline-none"
              />
              <span className="text-muted-foreground">–</span>
              <input
                type="number"
                min={0}
                value={maxRate}
                onChange={(e) => setMaxRate(e.target.value)}
                placeholder="Max $"
                aria-label="Maximum hourly rate"
                className="h-9 w-24 rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#7c3aed] focus:outline-none"
              />
              <button
                type="button"
                onClick={applyRate}
                className="h-9 rounded-lg bg-muted px-4 text-xs font-bold text-foreground transition-colors hover:bg-[#7c3aed] hover:text-white"
              >
                Apply
              </button>
              <button
                type="button"
                onClick={resetFilters}
                aria-label="Reset all filters"
                className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-[#7c3aed]"
              >
                <RotateCcw className="size-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Active filter notice */}
        {hasActiveFilters && (
          <p className="mt-4 text-sm text-muted-foreground">
            Filtering by{" "}
            <span className="font-bold text-foreground">
              {category !== "All" ? category : "all categories"}
            </span>
            {appliedRate.min !== null && ` · from $${appliedRate.min}`}
            {appliedRate.max !== null && ` · up to $${appliedRate.max}`}
          </p>
        )}

        {/* Cards grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.length > 0 ? (
            filtered.map((studio) => (
              <StudioCard key={studio._id} studio={studio} />
            ))
          ) : (
            <div className="rounded-2xl border border-border bg-card px-6 py-16 text-center md:col-span-2 lg:col-span-3 dark:bg-[#161618]">
              <p className="font-bold text-foreground">No studios match</p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Try a different search term or reset the filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 h-10 rounded-xl bg-[#7c3aed] px-6 text-sm font-bold text-white transition-colors hover:bg-[#6d28d9]"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
