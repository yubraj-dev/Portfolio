"use client";

import React from "react";
import {
  Activity,
  ArrowRight,
  ArrowUp,
  Document,
  Folder,
  Message,
  Work,
} from "react-iconly";

export type IconlyName =
  | "activity"
  | "arrow-right"
  | "arrow-up"
  | "document"
  | "folder"
  | "message"
  | "work";

interface IconlyIconProps {
  name: IconlyName;
  size?: number;
  className?: string;
}

const iconComponents = {
  activity: Activity,
  "arrow-right": ArrowRight,
  "arrow-up": ArrowUp,
  document: Document,
  folder: Folder,
  message: Message,
  work: Work,
};

export const IconlyIcon: React.FC<IconlyIconProps> = ({
  name,
  size = 16,
  className,
}) => {
  const IconComponent = iconComponents[name];
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${className ?? ""}`}
      aria-hidden="true"
    >
      <IconComponent
        set="light"
        stroke="regular"
        size={size}
        primaryColor="currentColor"
      />
    </span>
  );
};
