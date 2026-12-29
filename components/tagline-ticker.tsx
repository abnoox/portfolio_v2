"use client";

import React, { useEffect, useState } from "react";

const LINES = [
  "Design Engineer",
  "Tech Explorer",
  "Building clean interfaces",
  "Always learning",
];

export const TaglineTicker = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((value) => (value + 1) % LINES.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, []);

  const line = LINES[index];

  return (
    <p className="font-pixel text-sm leading-snug text-balance text-neutral-500 dark:text-neutral-300 sm:text-[15px]">
      <span className="inline-flex min-h-5 min-w-[24ch] overflow-hidden font-medium text-inherit">
        <span
          className="inline-block whitespace-pre-wrap"
          aria-label={line}
        >
          <span className="sr-only">{line}</span>
          {line.split("").map((char, i) => (
            <span
              key={`${index}-${i}`}
              aria-hidden="true"
              className="ticker-letter inline-block whitespace-pre"
              style={{ animationDelay: `${i * 20}ms` }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </span>
      </span>
    </p>
  );
};
