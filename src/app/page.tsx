import { Categories } from "@/components/categories";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";

export default function Home() {
  return (
    <div>
      <Hero />
      <Categories />
      <HowItWorks />
    </div>
  );
}
