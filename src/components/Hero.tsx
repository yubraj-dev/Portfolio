import React from "react";
import { portfolioData } from "@/data/portfolio";
import { IconlyIcon } from "./ui/IconlyIcon";

export const Hero: React.FC = () => {
  return (
    <section className="pt-[68px] pb-[68px] text-center">
      <div className="max-w-[640px] mx-auto">
        <span className="inline-flex items-center rounded-[8px] bg-surface px-[12px] py-[6px] text-label-sm text-primary">
          {portfolioData.personal.location}
        </span>

        <h1 className="mt-[16px] text-headline-display text-primary [text-wrap:balance]">
          {portfolioData.personal.fullName}
        </h1>

        <p className="mt-[12px] text-body-lg text-primary">
          {portfolioData.personal.role}
        </p>

        <p className="mt-[6px] text-body-md text-secondary">
          {portfolioData.personal.focus}
        </p>

        <div className="mt-[30px] flex flex-wrap items-center justify-center gap-[16px]">
          <a
            href="#projects"
            className="inline-flex items-center justify-center h-[40px] px-[16px] py-[8px] rounded-[0px] bg-primary text-neutral text-label-md hover:bg-accent transition-colors duration-150"
          >
            Early projects
          </a>

          <a
            href={`mailto:${portfolioData.personal.email}`}
            className="inline-flex items-center justify-center gap-[6px] h-[40px] px-[16px] py-[8px] rounded-[4px] border border-border bg-neutral text-primary text-label-md hover:bg-surface transition-colors duration-150"
          >
            <IconlyIcon name="message" size={16} />
            <span>Email</span>
          </a>
        </div>
      </div>
    </section>
  );
};
