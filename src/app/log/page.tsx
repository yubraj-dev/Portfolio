import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IconlyIcon } from "@/components/ui/IconlyIcon";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Log — ${portfolioData.personal.fullName}`,
  description: "Public learning log and recent builds.",
};

export default function LogPage() {
  return (
    <div className="min-h-screen bg-neutral text-on-surface flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-[760px] w-full mx-auto px-[16px] sm:px-[30px]">
        <section className="pt-[68px] pb-[40px]">
          <Link
            href="/"
            className="inline-flex items-center gap-[6px] text-label-md text-secondary hover:text-primary transition-colors duration-150"
          >
            <IconlyIcon name="arrow-right" size={16} className="rotate-180" />
            <span>Back home</span>
          </Link>

          <div className="mt-[16px] flex flex-wrap items-baseline justify-between gap-[16px]">
            <h1 className="text-headline-lg text-primary">Log</h1>
            <span className="text-caption text-secondary">
              Updated as things ship
            </span>
          </div>

          <p className="mt-[6px] text-body-md text-secondary">
            Short notes on what I built, studied, or fixed recently.
          </p>

          <div className="mt-[30px] rounded-[8px] border border-border bg-neutral p-[16px] divide-y divide-border">
            {portfolioData.log.map((entry, idx) => (
              <div
                key={`${entry.date}-${idx}`}
                className="py-[12px] first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline gap-[6px] sm:gap-[16px]"
              >
                <span className="text-caption text-secondary w-[64px] shrink-0">
                  {entry.date}
                </span>
                <p className="text-body-sm text-primary">{entry.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
