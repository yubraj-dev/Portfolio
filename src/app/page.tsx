import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CurrentlySection } from "@/components/CurrentlySection";
import { Projects } from "@/components/Projects";
import { LinksSection } from "@/components/LinksSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral text-on-surface flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-[760px] w-full mx-auto px-[16px] sm:px-[30px]">
        <Hero />
        <div className="h-px bg-border" />
        <CurrentlySection />
        <div className="h-px bg-border" />
        <Projects />
        <div className="h-px bg-border" />
        <LinksSection />
      </main>

      <Footer />
    </div>
  );
}
