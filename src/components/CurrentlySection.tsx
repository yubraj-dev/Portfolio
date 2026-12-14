import React from "react";
import Link from "next/link";
import { portfolioData, NowItem } from "@/data/portfolio";
import { SectionHeader } from "./ui/SectionHeader";
import { IconlyIcon } from "./ui/IconlyIcon";
import { GitHubContributions } from "./GitHubContributions";

export const CurrentlySection: React.FC = () => {
  const latestLog = portfolioData.log[0];

  return (
    <section id="now" className="py-[40px]">
      <SectionHeader
        title="Currently building"
        action={
          <span className="inline-flex items-center rounded-[8px] bg-surface px-[12px] py-[6px] text-label-sm text-primary">
            {portfolioData.personal.semester} · {portfolioData.now.period}
          </span>
        }
      />

      <div className="rounded-[8px] border border-border bg-neutral p-[16px] divide-y divide-border">
        {portfolioData.now.items.map((item: NowItem, idx: number) => (
          <div
            key={idx}
            className="py-[12px] first:pt-0 last:pb-0 flex items-start gap-[12px]"
          >
            <IconlyIcon
              name={item.active ? "activity" : "document"}
              size={16}
              className={`mt-[2px] ${
                item.active ? "text-primary" : "text-secondary"
              }`}
            />
            <p className="text-body-sm text-primary">{item.text}</p>
          </div>
        ))}
      </div>

      <GitHubContributions />

      {latestLog && (
        <Link
          href="/log"
          className="mt-[16px] group flex items-center justify-between gap-[16px] rounded-[8px] border border-border bg-surface/60 hover:bg-surface px-[16px] py-[12px] transition-colors duration-150"
        >
          <div className="flex items-baseline gap-[12px] min-w-0">
            <span className="text-caption text-secondary shrink-0">
              {latestLog.date}
            </span>
            <span className="text-body-sm text-primary truncate">
              {latestLog.text}
            </span>
          </div>

          <span className="inline-flex items-center gap-[6px] text-label-sm text-primary group-hover:text-secondary transition-colors duration-150 shrink-0">
            <span>/log</span>
            <IconlyIcon name="arrow-right" size={14} />
          </span>
        </Link>
      )}
    </section>
  );
};
