import { connection } from "next/server";
import { ExploreStudiosClient } from "@/components/explore-studios/explore-studios-client";
import type { Studio } from "@/components/shared/studio-card";

export const instant = false;

const ExploreStudiosPage = async () => {
  await connection();
  let studios: Studio[] = [];
  let loadError = false;
  try {
    const res = await fetch("http://localhost:8000/studios", {
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Studio API returned ${res.status}`);
    const data: unknown = await res.json();
    if (Array.isArray(data)) studios = data;
  } catch (error) {
    console.error("Could not load studios:", error);
    loadError = true;
  }

  return <ExploreStudiosClient studios={studios} loadError={loadError} />;
};

export default ExploreStudiosPage;
