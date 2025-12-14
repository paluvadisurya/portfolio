import { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { BuildsList } from "./builds-list";

export const metadata: Metadata = {
  title: "Builds | Paluvadi Surya",
  description:
    "Things I've built, tinkered with, or am currently cooking up.",
};

export default function BuildsPage() {
  return (
    <>
      <Navigation />
      <main className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-16">
            <span className="text-sm text-muted-foreground mb-4 block">
              the full collection
            </span>
            <p className="text-muted-foreground max-w-lg">
              Everything I've built or currently tinkering with. Each one started with 
              a simple thought and went from there.
            </p>
          </div>

          <BuildsList />
        </div>
      </main>
      <Footer />
    </>
  );
}
