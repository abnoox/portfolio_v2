"use client";

import React from "react";
import { cn } from "@/lib/utils";

export const HandNote = ({
  text,
  className,
  rotate = -2,
}: {
  text: string;
  className?: string;
  rotate?: number;
}) => {
  return (
    <span
      className={cn("hand-note font-notes", className)}
      style={{ "--note-rotate": `${rotate}deg` } as React.CSSProperties}
      tabIndex={0}
      role="note"
    >
      <span className="hand-note-text">{text}</span>
      <svg
        className="hand-note-swash"
        viewBox="0 0 120 16"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M4 9.5 C 20 4.6, 36 12.2, 55 8.4 C 72 5.1, 90 10.2, 116 6.2" />
      </svg>
    </span>
  );
};
