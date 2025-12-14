"use client";

import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { Explore } from "@/components/explore";
import { Backstory } from "@/components/backstory";
import { Chapters } from "@/components/chapters";
import { Hello } from "@/components/hello";
import { Footer } from "@/components/footer";
import { FloatingNav } from "@/components/floating-nav";
import { CursorGlow } from "@/components/cursor-glow";
import { ScrollProgress } from "@/components/scroll-progress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <Navigation />
      <FloatingNav />
      <main>
        <Hero />
        <Explore />
        <Backstory />
        <Chapters />
        <Hello />
      </main>
      <Footer />
    </>
  );
}
