import React from "react";

const INK = "#18181b";
const BLUE = "#2f6fff";
const WHITE = "#ffffff";

export const BlogSticker = () => (
  <svg
    viewBox="0 0 44 44"
    preserveAspectRatio="xMidYMid meet"
    overflow="visible"
    aria-hidden="true"
    className="block h-full w-full overflow-visible"
  >
    <g transform="rotate(38 22 22)">
      <path
        d="M15 7 H27 V33 L21 41 L15 33 Z"
        fill={WHITE}
        stroke={WHITE}
        strokeWidth="5.4"
        strokeLinejoin="round"
      />
      <path
        d="M15 7 H27 V33 L21 41 L15 33 Z"
        fill="#f5f7ff"
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <rect x="15" y="6" width="12" height="6" rx="2" fill={BLUE} stroke={INK} strokeWidth="2" />
      <path d="M15 14.5 H27 M15 32.5 H27" stroke={INK} strokeWidth="1.6" />
      <path d="M18.4 35.2 L21 39.8 L23.6 35.2 Z" fill={INK} />
    </g>
    <path
      d="M5 39 C 9 37, 12 41, 16 39"
      fill="none"
      stroke={BLUE}
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);
