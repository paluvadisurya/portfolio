import { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ThoughtsList } from "./thoughts-list";

export const metadata: Metadata = {
  title: "Thoughts | Paluvadi Surya",
  description:
    "Notes on data, AI, building things, and lessons learnt along the way.",
};

export default function ThoughtsPage() {
  return (
    <>
      <Navigation />
      <main className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-16">
            <span className="text-sm text-muted-foreground mb-4 block">
              all my writings
            </span>
            <p className="text-muted-foreground max-w-lg">
              Notes on data, AI, product building, and things I figured out 
              the hard way.
            </p>
          </div>

          <ThoughtsList />
        </div>
      </main>
      <Footer />
    </>
  );
}
