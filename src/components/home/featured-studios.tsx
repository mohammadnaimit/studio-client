import { Sparkles } from "lucide-react";
import { connection } from "next/server";
import type { Studio } from "@/components/shared/studio-card";
import { StudioCard } from "@/components/shared/studio-card";
import { apiUrl } from "@/lib/api-url";
import { getTokenFromServer } from "@/lib/getTokenFromServer";

export async function FeaturedStudios() {
  await connection();
  let studios: Studio[] = [];
  let loadError = false;

  try {
    const token = await getTokenFromServer();
    const response = await fetch(`${apiUrl}/studios?limit=6`, {
      cache: "no-store",
      headers: { authorization: `Bearer ${token}` },
    });
    if (!response.ok) {
      throw new Error(`Studio API returned ${response.status}`);
    }

    const data: unknown = await response.json();
    if (Array.isArray(data)) studios = data.slice(0, 6);
  } catch (error) {
    console.error("Could not load featured studios:", error);
    loadError = true;
  }

  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#7c3aed] uppercase dark:text-[#a78bfa]">
            <Sparkles className="size-4" />
            Handpicked spaces
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Featured Creative Studios
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Explore recently listed spaces ready for your next production.
          </p>
        </div>

        {studios.length > 0 ? (
          <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {studios.map((studio) => (
              <StudioCard key={studio._id} studio={studio} />
            ))}
          </div>
        ) : (
          <div className="mt-9 rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
            <p className="font-semibold text-foreground">
              {loadError
                ? "Featured studios could not be loaded"
                : "Featured studios will appear here"}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {loadError
                ? "Please try again later or visit the full studio catalog."
                : "Check back soon or browse the full studio catalog."}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
