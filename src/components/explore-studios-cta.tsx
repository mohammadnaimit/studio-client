"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function ExploreStudiosCta() {
  return (
    <Button
      render={<Link href="/explore-studios" />}
      nativeButton={false}
      onClick={() => window.scrollTo(0, 0)}
      className="h-12 gap-2 rounded-lg bg-[#7c3aed] px-7 text-sm font-semibold text-white shadow-lg shadow-[#7c3aed]/30 hover:bg-[#6d28d9]"
    >
      Start Exploring Workspaces
      <ArrowRight className="size-4" />
    </Button>
  );
}
