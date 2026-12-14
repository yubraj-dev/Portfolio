import React from "react";
import { portfolioData, EarlyProject } from "@/data/portfolio";
import { SectionHeader } from "./ui/SectionHeader";
import { IconlyIcon } from "./ui/IconlyIcon";

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-[40px]">
      <SectionHeader
        title="Early projects"
        action={
          <span className="text-caption text-secondary">Public repositories</span>
        }
      />

      <div className="space-y-[16px]">
        {portfolioData.projects.map((project: EarlyProject) => (
          <article
            key={project.id}
            className="rounded-[8px] border border-border bg-neutral p-[16px]"
          >
            <div className="flex flex-wrap items-center justify-between gap-[16px] pb-[16px] border-b border-border">
              <div className="flex flex-wrap items-center gap-[12px]">
                <h3 className="text-label-lg text-primary">{project.title}</h3>

                <div className="flex flex-wrap items-center gap-[6px]">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-[8px] bg-surface px-[12px] py-[6px] text-label-sm text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-[16px]">
                {project.liveUrl ? (
                  <>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-body-sm text-secondary hover:text-primary transition-colors duration-150"
                    >
                      Source
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-[6px] text-label-md text-primary hover:text-secondary transition-colors duration-150"
                    >
                      <span>Live</span>
                      <IconlyIcon name="arrow-right" size={16} />
                    </a>
                  </>
                ) : (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-[6px] text-label-md text-primary hover:text-secondary transition-colors duration-150"
                  >
                    <span>Source</span>
                    <IconlyIcon name="arrow-right" size={16} />
                  </a>
                )}
              </div>
            </div>

            <p className="mt-[16px] text-body-sm text-primary">
              {project.summary}
            </p>

            <ul className="mt-[8px] space-y-[6px]">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-[10px]">
                  <span
                    className="mt-[8px] h-[4px] w-[4px] rounded-full bg-secondary shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-body-sm text-secondary">{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};
