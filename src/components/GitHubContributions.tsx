"use client";

import React, { useEffect, useMemo, useState } from "react";
import initialContributions from "@/data/githubContributions.json";
import { portfolioData } from "@/data/portfolio";
import { IconlyIcon } from "./ui/IconlyIcon";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionsPayload {
  total: {
    lastYear: number;
  };
  contributions: ContributionDay[];
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[#ebedf0] border border-[#1b1f23]/[0.06]",
  1: "bg-[#9be9a8] border border-[#1b1f23]/[0.06]",
  2: "bg-[#40c463] border border-[#1b1f23]/[0.06]",
  3: "bg-[#30a14e] border border-[#1b1f23]/[0.06]",
  4: "bg-[#216e39] border border-[#1b1f23]/[0.06]",
};

function formatContributionDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export const GitHubContributions: React.FC = () => {
  const username = portfolioData.personal.githubUsername;
  const [data, setData] = useState<ContributionsPayload>(
    initialContributions as ContributionsPayload
  );
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(
        username
      )}?y=last`,
      { signal: controller.signal }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: ContributionsPayload | null) => {
        if (payload && Array.isArray(payload.contributions)) {
          setData(payload);
        }
      })
      .catch(() => {
        // Keep static snapshot when offline or aborted.
      });

    return () => controller.abort();
  }, [username]);

  const { weeks, monthLabels } = useMemo(() => {
    const days = data.contributions;
    if (!days.length) {
      return { weeks: [] as (ContributionDay | null)[][], monthLabels: [] as { label: string; colIndex: number }[] };
    }

    const firstWeekday = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
    const padded: (ContributionDay | null)[] = [
      ...Array.from({ length: firstWeekday }, () => null),
      ...days,
    ];

    const groupedWeeks: (ContributionDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      const week = padded.slice(i, i + 7);
      while (week.length < 7) week.push(null);
      groupedWeeks.push(week);
    }

    const labels: { label: string; colIndex: number }[] = [];
    let lastMonth = -1;
    groupedWeeks.forEach((week, colIndex) => {
      const firstRealDay = week.find((d): d is ContributionDay => d !== null);
      if (!firstRealDay) return;
      const month = new Date(`${firstRealDay.date}T00:00:00Z`).getUTCMonth();
      if (month !== lastMonth) {
        if (labels.length === 0 || colIndex - labels[labels.length - 1].colIndex >= 3) {
          labels.push({ label: MONTHS[month], colIndex });
        }
        lastMonth = month;
      }
    });

    return { weeks: groupedWeeks, monthLabels: labels };
  }, [data.contributions]);

  const totalCount = data.total?.lastYear ?? 0;

  return (
    <div className="mt-[16px] rounded-[8px] border border-border bg-neutral p-[16px]">
      <div className="flex flex-wrap items-center justify-between gap-[16px] pb-[16px] border-b border-border">
        <div className="flex flex-wrap items-baseline gap-[12px]">
          <span className="text-label-md text-primary">GitHub activity</span>
          <span className="text-caption text-secondary">
            {totalCount} contributions in the last year
          </span>
        </div>

        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-[6px] text-label-sm text-primary hover:text-secondary transition-colors duration-150"
        >
          <span>@{username}</span>
          <IconlyIcon name="arrow-right" size={14} />
        </a>
      </div>

      <div className="mt-[16px] overflow-x-auto pb-[6px]">
        <div className="inline-block min-w-max">
          {/* Month labels */}
          <div className="relative h-[16px] ml-[28px] mb-[6px]">
            {monthLabels.map((m) => (
              <span
                key={`${m.label}-${m.colIndex}`}
                className="absolute top-0 text-caption text-secondary"
                style={{ left: `${m.colIndex * 12}px` }}
              >
                {m.label}
              </span>
            ))}
          </div>

          {/* Day labels + 7-row heatmap */}
          <div className="flex items-start gap-[6px]">
            <div className="grid grid-rows-7 gap-[3px] w-[22px] text-caption text-secondary shrink-0">
              <span className="h-[9px]" />
              <span className="h-[9px] leading-[9px]">Mon</span>
              <span className="h-[9px]" />
              <span className="h-[9px] leading-[9px]">Wed</span>
              <span className="h-[9px]" />
              <span className="h-[9px] leading-[9px]">Fri</span>
              <span className="h-[9px]" />
            </div>

            <div className="flex gap-[3px]">
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                  {week.map((day, dIdx) =>
                    day ? (
                      <button
                        key={day.date}
                        type="button"
                        onMouseEnter={() => setHoveredDay(day)}
                        onFocus={() => setHoveredDay(day)}
                        onMouseLeave={() => setHoveredDay(null)}
                        aria-label={`${day.count} ${
                          day.count === 1 ? "contribution" : "contributions"
                        } on ${formatContributionDate(day.date)}`}
                        className={`h-[9px] w-[9px] rounded-[2px] transition-opacity duration-150 hover:opacity-80 focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary ${
                          LEVEL_COLORS[day.level]
                        }`}
                      />
                    ) : (
                      <span
                        key={`empty-${wIdx}-${dIdx}`}
                        className="h-[9px] w-[9px]"
                        aria-hidden="true"
                      />
                    )
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer legend + hover detail */}
      <div className="mt-[12px] pt-[12px] border-t border-border flex flex-wrap items-center justify-between gap-[16px]">
        <span className="text-caption text-secondary">
          {hoveredDay
            ? `${hoveredDay.count} ${
                hoveredDay.count === 1 ? "contribution" : "contributions"
              } on ${formatContributionDate(hoveredDay.date)}`
            : "Hover any square to inspect daily activity"}
        </span>

        <div className="flex items-center gap-[6px] text-caption text-secondary">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((level) => (
            <span
              key={level}
              className={`h-[9px] w-[9px] rounded-[2px] ${LEVEL_COLORS[level]}`}
              aria-hidden="true"
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
};
