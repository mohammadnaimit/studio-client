import { Aperture, ArrowLeft, Clapperboard } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6 py-16">
      <div className="w-full max-w-xl rounded-3xl border border-border bg-card p-8 text-center shadow-sm sm:p-12">
        <div className="relative mx-auto flex size-28 items-center justify-center rounded-full bg-[#7c3aed]/10">
          <Aperture className="size-16 text-[#7c3aed]" />
          <Clapperboard className="absolute right-0 bottom-0 size-9 rounded-full bg-card p-1.5 text-[#7c3aed]" />
        </div>
        <p className="mt-7 text-sm font-bold tracking-[0.16em] text-[#7c3aed] uppercase">
          Studio not found
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          This page is off set.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          The link may be incorrect, or this creative space may no longer be
          available.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex h-11 items-center gap-2 rounded-xl bg-[#7c3aed] px-5 text-sm font-bold text-white transition-colors hover:bg-[#6d28d9]"
        >
          <ArrowLeft className="size-4" />
          Return to Home
        </Link>
      </div>
    </main>
  );
}
