import React from "react";
import { portfolioData, LinkItem } from "@/data/portfolio";
import { SectionHeader } from "./ui/SectionHeader";
import { IconlyIcon } from "./ui/IconlyIcon";

export const LinksSection: React.FC = () => {
  return (
    <section id="links" className="py-[40px]">
      <SectionHeader title="Links" />

      <div className="rounded-[8px] border border-border bg-neutral divide-y divide-border overflow-hidden">
        {portfolioData.links.map((link: LinkItem) => {
          const isEmail = link.icon === "message";

          return (
            <a
              key={link.name}
              href={link.url}
              target={isEmail ? undefined : "_blank"}
              rel={isEmail ? undefined : "noreferrer"}
              className="group flex items-center justify-between gap-[16px] p-[16px] hover:bg-surface transition-colors duration-150"
            >
              <div className="flex items-center gap-[12px] min-w-0">
                <IconlyIcon
                  name={link.icon}
                  size={16}
                  className="text-secondary group-hover:text-primary transition-colors duration-150"
                />
                <span className="text-label-md text-primary">{link.name}</span>
              </div>

              <div className="flex items-center gap-[6px] text-body-sm text-secondary shrink-0">
                <span>{link.handle}</span>
                <IconlyIcon
                  name="arrow-right"
                  size={16}
                  className="text-secondary group-hover:text-primary transition-colors duration-150"
                />
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};
