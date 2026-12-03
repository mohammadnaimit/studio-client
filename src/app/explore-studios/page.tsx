import { ExploreStudiosClient } from "@/components/explore-studios-client";
import type { Studio } from "@/components/studio-card";

// ব্যাকএন্ড থেকে প্রতিবার ফ্রেশ ডাটা নিতে হবে — প্রিরেন্ডার নয়
export const instant = false;

const ExploreStudiosPage = async () => {
  // ব্যাকএন্ড বন্ধ থাকলেও পেজ ক্র্যাশ করবে না
  let studios: Studio[] = [];
  try {
    const res = await fetch("http://localhost:8000/studios");
    const text = await res.text();
    if (text) {
      const data = JSON.parse(text);
      if (Array.isArray(data)) studios = data;
    }
  } catch {
    studios = [];
  }

  return <ExploreStudiosClient studios={studios} />;
};

export default ExploreStudiosPage;
