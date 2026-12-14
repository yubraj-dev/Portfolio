"use client";

import React from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { IconlyIcon } from "./ui/IconlyIcon";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-neutral mt-[30px]">
      <div className="max-w-[760px] mx-auto px-[16px] sm:px-[30px]">
        <div className="h-px bg-border" />

        <div className="py-[40px] flex flex-col sm:flex-row items-center justify-between gap-[16px]">
          <span className="text-caption text-secondary">
            {portfolioData.footer.copyright}
          </span>

          <div className="flex flex-wrap items-center justify-center gap-[16px]">
            {portfolioData.footer.nav.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-label-md text-secondary hover:text-primary transition-colors duration-150"
              >
                {link.label}
              </Link>
            ))}

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-[6px] h-[40px] px-[16px] py-[8px] rounded-[4px] border border-border bg-neutral text-label-md text-primary hover:bg-surface transition-colors duration-150"
              aria-label="Back to top"
            >
              <IconlyIcon name="arrow-up" size={16} />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
