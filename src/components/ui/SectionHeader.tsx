import React from "react";

interface SectionHeaderProps {
  title: string;
  action?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, action }) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-[16px] mb-[16px]">
      <h2 className="text-headline-sm text-primary">{title}</h2>
      {action}
    </div>
  );
};
