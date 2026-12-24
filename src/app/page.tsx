import type { Metadata } from "next";
import { BracesStory } from "@/components/braces/BracesStory";

const title = "Rikaz Amjad — Full stack software engineer";
const description = "Bring me the problem and I'll bring you the software that solves it.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function HomePage() {
  return <BracesStory />;
}
