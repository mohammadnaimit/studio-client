import { Aperture } from "lucide-react";

export default function Loading() {
  return (
    <output
      className="flex min-h-[60vh] flex-col items-center justify-center gap-4"
      aria-live="polite"
    >
      <Aperture className="size-10 animate-spin text-[#7c3aed]" />
      <p className="text-sm font-semibold text-muted-foreground">
        Setting up your studio...
      </p>
      <span className="sr-only">Loading StudioSpace</span>
    </output>
  );
}
