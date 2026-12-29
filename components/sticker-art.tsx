import React from "react";

export type StickerKind =
  | "cursor"
  | "pencil"
  | "type"
  | "grid"
  | "idea"
  | "bolt"
  | "toggle"
  | "trophy"
  | "preview"
  | "thought"
  | "box"
  | "wrench"
  | "layers"
  | "globe"
  | "sparkle"
  | "compass"
  | "notebook"
  | "quill";

const INK = "#18181b";
const BLUE = "#2f6fff";
const WHITE = "#ffffff";

const SANS = "var(--font-sans), Inter, system-ui, sans-serif";

const fit = {
  preserveAspectRatio: "xMidYMid meet" as const,
  overflow: "visible" as const,
};

const CutRect = ({
  x,
  y,
  width,
  height,
  rx,
  fill = WHITE,
  stroke = INK,
  strokeWidth = 2.2,
  cut = 5,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  rx: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  cut?: number;
}) => (
  <>
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={rx}
      fill={WHITE}
      stroke={WHITE}
      strokeWidth={cut}
      strokeLinejoin="round"
    />
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={rx}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
    />
  </>
);

export const StickerArt = ({ kind }: { kind: StickerKind }) => {
  if (kind === "toggle") {
    return (
      <svg viewBox="0 0 44 40" {...fit}>
        <rect
          x="4"
          y="11"
          width="36"
          height="18"
          rx="9"
          fill={WHITE}
          stroke={WHITE}
          strokeWidth="6"
        />
        <rect
          x="4"
          y="11"
          width="36"
          height="18"
          rx="9"
          fill="#f5f7ff"
          stroke={INK}
          strokeWidth="2.2"
        />
        <path
          d="M11 20 H18"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.35"
        />
        <circle cx="30" cy="20" r="6" fill={BLUE} stroke={INK} strokeWidth="1.8" />
        <path
          d="M27.5 17.2 C 28.4 16.4, 29.6 16.1, 30.6 16.4"
          fill="none"
          stroke={WHITE}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (kind === "trophy") {
    return (
      <svg viewBox="0 0 44 40" {...fit}>
        <path
          d="M12.2 7.8 C 6 7.4, 5.4 14.6, 12.6 15.4"
          fill="none"
          stroke={WHITE}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M31.8 7.8 C 38 7.4, 38.6 14.6, 31.4 15.4"
          fill="none"
          stroke={WHITE}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M13.4 9.4 H30.6 C 30.4 15.4, 27.6 21, 22 21 C 16.4 21, 13.6 15.4, 13.4 9.4 Z"
          fill={WHITE}
          stroke={WHITE}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <rect
          x="11.8"
          y="5.2"
          width="20.4"
          height="4.2"
          rx="2.1"
          fill={WHITE}
          stroke={WHITE}
          strokeWidth="6"
        />
        <path
          d="M22 21 V27.2"
          stroke={WHITE}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <rect
          x="14"
          y="27.2"
          width="16"
          height="5.2"
          rx="2"
          fill={WHITE}
          stroke={WHITE}
          strokeWidth="6"
        />
        <path
          d="M12.2 7.8 C 6 7.4, 5.4 14.6, 12.6 15.4"
          fill="none"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M31.8 7.8 C 38 7.4, 38.6 14.6, 31.4 15.4"
          fill="none"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M13.4 9.4 H30.6 C 30.4 15.4, 27.6 21, 22 21 C 16.4 21, 13.6 15.4, 13.4 9.4 Z"
          fill="#fff7dc"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M14.8 12.6 H29.2"
          stroke={BLUE}
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <rect
          x="11.8"
          y="5.2"
          width="20.4"
          height="4.2"
          rx="2.1"
          fill="#fff7dc"
          stroke={INK}
          strokeWidth="2"
        />
        <path
          d="M22 21 V27.2"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <rect
          x="14"
          y="27.2"
          width="16"
          height="5.2"
          rx="2"
          fill="#fff7dc"
          stroke={INK}
          strokeWidth="2.2"
        />
        <path
          d="M14.6 7.3 H18.2"
          stroke={WHITE}
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.9"
        />
      </svg>
    );
  }

  if (kind === "preview") {
    return (
      <svg viewBox="0 0 44 40" {...fit}>
        <rect
          x="8"
          y="6"
          width="28"
          height="28"
          rx="8"
          fill={WHITE}
          stroke={WHITE}
          strokeWidth="6"
        />
        <rect
          x="8"
          y="6"
          width="28"
          height="28"
          rx="8"
          fill={BLUE}
          stroke={INK}
          strokeWidth="2.2"
        />
        <path
          d="M19 14 L28 20 L19 26 Z"
          fill={WHITE}
          stroke={INK}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M12.6 11.4 C 14.1 9.1, 16.3 7.8, 18.7 7.5"
          fill="none"
          stroke={WHITE}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    );
  }

  if (kind === "cursor") {
    return (
      <svg viewBox="0 0 36 38" {...fit}>
        <rect
          x="8"
          y="3"
          width="20"
          height="31"
          rx="5"
          fill={WHITE}
          stroke={WHITE}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <rect
          x="8"
          y="3"
          width="20"
          height="31"
          rx="5"
          fill="#f5f7ff"
          stroke={INK}
          strokeWidth="2.2"
        />
        <path d="M16 6.5 H20" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        <rect x="11.5" y="11" width="5.5" height="5.5" rx="1.5" fill={BLUE} />
        <rect
          x="19"
          y="11"
          width="5.5"
          height="5.5"
          rx="1.5"
          fill={INK}
          opacity="0.22"
        />
        <rect x="11.5" y="19" width="13" height="2.4" rx="1.2" fill={INK} opacity="0.35" />
        <rect x="11.5" y="24" width="8" height="2.4" rx="1.2" fill={INK} opacity="0.2" />
        <path d="M16 30.5 H20" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "idea") {
    return (
      <svg viewBox="0 0 44 40" {...fit}>
        <path
          d="M22 4 C 13.2 4 6.5 10.3 6.5 18 C 6.5 23 9.5 27 13.5 30 H 30.5 C 34.5 27 37.5 23 37.5 18 C 37.5 10.3 30.8 4 22 4 Z"
          fill={WHITE}
          stroke={WHITE}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          d="M22 4 C 13.2 4 6.5 10.3 6.5 18 C 6.5 23 9.5 27 13.5 30 H 30.5 C 34.5 27 37.5 23 37.5 18 C 37.5 10.3 30.8 4 22 4 Z"
          fill="#fff7dc"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M22 24 V14 M17.5 18 L22 13 L26.5 18"
          fill="none"
          stroke={BLUE}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 34 H28 M18.5 38 H25.5"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (kind === "bolt") {
    return (
      <svg viewBox="0 0 44 40" {...fit}>
        <path
          d="M26.4 3.6 L8.4 22.8 L19.4 22.2 L16.6 36.4 L36.4 15.4 L24.6 15.8 Z"
          fill={WHITE}
          stroke={WHITE}
          strokeWidth="6.5"
          strokeLinejoin="round"
        />
        <path
          d="M26.4 3.6 L8.4 22.8 L19.4 22.2 L16.6 36.4 L36.4 15.4 L24.6 15.8 Z"
          fill="#ffe27a"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M22.6 8.4 L14.8 18.4"
          fill="none"
          stroke={WHITE}
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M28.8 19.2 L21.8 26.8"
          fill="none"
          stroke={BLUE}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.85"
        />
      </svg>
    );
  }

  if (kind === "pencil") {
    return (
      <svg viewBox="0 0 56 40" {...fit}>
        <path
          d="M14.9 32.2 C 10.2 32.2, 6.4 30.2, 5.2 26.6 C 4.4 24.2, 5.4 22.4, 7.6 21.8"
          fill="none"
          stroke={WHITE}
          strokeWidth="8"
          strokeLinecap="round"
        />
        <g transform="rotate(-45 30 17)">
          <path
            d="M18 12.2 L8.5 17 L18 21.8 Z"
            fill={WHITE}
            stroke={WHITE}
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <rect x="17.5" y="12.2" width="25.5" height="9.6" fill={WHITE} stroke={WHITE} strokeWidth="6" />
          <rect x="42.8" y="12.2" width="3.6" height="9.6" fill={WHITE} stroke={WHITE} strokeWidth="6" />
          <rect x="45.8" y="12.2" width="5.2" height="9.6" rx="2.2" fill={WHITE} stroke={WHITE} strokeWidth="6" />
          <path
            d="M18 12.2 L8.5 17 L18 21.8 Z"
            fill="#f5e3c2"
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M8.5 17 L12.4 15 L12.4 19 Z" fill={INK} />
          <rect x="17.5" y="12.2" width="25.5" height="9.6" fill="#fff7dc" stroke={INK} strokeWidth="2.2" />
          <path d="M18.4 15.2 H39.4" stroke={WHITE} strokeWidth="1.3" strokeLinecap="round" opacity="0.85" />
          <rect x="42.8" y="12.2" width="3.6" height="9.6" fill="#dbe3f5" stroke={INK} strokeWidth="1.8" />
          <path d="M44.6 12.9 V21.1" stroke={INK} strokeWidth="1.1" opacity="0.45" />
          <rect x="45.8" y="12.2" width="5.2" height="9.6" rx="2.2" fill={BLUE} stroke={INK} strokeWidth="2.2" />
        </g>
        <path
          d="M14.9 32.2 C 10.2 32.2, 6.4 30.2, 5.2 26.6 C 4.4 24.2, 5.4 22.4, 7.6 21.8"
          fill="none"
          stroke={INK}
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          d="M14.9 32.2 C 10.2 32.2, 6.4 30.2, 5.2 26.6 C 4.4 24.2, 5.4 22.4, 7.6 21.8"
          fill="none"
          stroke={BLUE}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (kind === "type") {
    return (
      <svg viewBox="0 0 48 38" {...fit}>
        <text
          x="3"
          y="27"
          fontSize="26"
          fontWeight="800"
          fill={INK}
          stroke={WHITE}
          strokeWidth="4.5"
          strokeLinejoin="round"
          paintOrder="stroke"
          fontFamily={SANS}
        >
          Aa
        </text>
        <path
          d="M3 32 H42"
          stroke={WHITE}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M3 32 H42"
          stroke={BLUE}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (kind === "grid") {
    return (
      <svg viewBox="0 0 44 38" {...fit}>
        <rect
          x="5"
          y="4"
          width="34"
          height="30"
          rx="4"
          fill={WHITE}
          stroke={WHITE}
          strokeWidth="6"
        />
        <rect
          x="5"
          y="4"
          width="34"
          height="30"
          rx="4"
          fill="#f5f7ff"
        />
        <rect x="16" y="14" width="12" height="10" fill={BLUE} />
        <rect
          x="28"
          y="24"
          width="11"
          height="10"
          fill={INK}
          opacity="0.14"
        />
        <path
          d="M16 4 V34 M28 4 V34 M5 14 H39 M5 24 H39"
          stroke={INK}
          strokeWidth="1.5"
          opacity="0.55"
        />
        <rect
          x="5"
          y="4"
          width="34"
          height="30"
          rx="4"
          fill="none"
          stroke={INK}
          strokeWidth="2.2"
        />
      </svg>
    );
  }

  if (kind === "box") {
    return (
      <svg viewBox="0 0 42 36" {...fit}>
        <polygon
          points="21,4 36,12 36,25 21,33 6,25 6,12"
          fill={WHITE}
          stroke={WHITE}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <polygon points="21,4 36,12 21,20 6,12" fill="#eef3ff" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
        <polygon points="6,12 21,20 21,33 6,25" fill="#d9e5ff" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
        <polygon points="36,12 21,20 21,33 36,25" fill={BLUE} stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
        <path d="M13.5,8 L28.5,16" stroke={BLUE} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "wrench") {
    return (
      <svg viewBox="0 0 44 36" {...fit}>
        <path
          d="M27.5 6.5 C24.2 6.5 21.5 9.2 21.5 12.5 C21.5 13.4 21.7 14.3 22.1 15.1 L10.2 27 C9.2 28 9.2 29.6 10.2 30.6 C11.2 31.6 12.8 31.6 13.8 30.6 L25.7 18.7 C26.5 19.1 27.4 19.3 28.3 19.3 C31.6 19.3 34.3 16.6 34.3 13.3 C34.3 12.2 34 11.2 33.5 10.3 L29.6 14.2 L26.6 11.2 L30.5 7.3 C29.6 6.8 28.6 6.5 27.5 6.5 Z"
          fill={WHITE}
          stroke={WHITE}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          d="M27.5 6.5 C24.2 6.5 21.5 9.2 21.5 12.5 C21.5 13.4 21.7 14.3 22.1 15.1 L10.2 27 C9.2 28 9.2 29.6 10.2 30.6 C11.2 31.6 12.8 31.6 13.8 30.6 L25.7 18.7 C26.5 19.1 27.4 19.3 28.3 19.3 C31.6 19.3 34.3 16.6 34.3 13.3 C34.3 12.2 34 11.2 33.5 10.3 L29.6 14.2 L26.6 11.2 L30.5 7.3 C29.6 6.8 28.6 6.5 27.5 6.5 Z"
          fill="#eef3ff"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <circle cx="12.2" cy="28.6" r="1.4" fill={BLUE} />
      </svg>
    );
  }

  if (kind === "layers") {
    return (
      <svg viewBox="0 0 44 36" {...fit}>
        <polygon points="22,5 38,12 22,19 6,12" fill={WHITE} stroke={WHITE} strokeWidth="6" strokeLinejoin="round" />
        <polyline points="6,19 22,26 38,19" fill="none" stroke={WHITE} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="6,25 22,32 38,25" fill="none" stroke={WHITE} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <polygon points="22,5 38,12 22,19 6,12" fill={BLUE} stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
        <polyline points="6,19 22,26 38,19" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="6,25 22,32 38,25" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (kind === "globe") {
    return (
      <svg viewBox="0 0 40 36" {...fit}>
        <circle cx="20" cy="18" r="12" fill={WHITE} stroke={WHITE} strokeWidth="6" />
        <circle cx="20" cy="18" r="12" fill="#eef3ff" stroke={INK} strokeWidth="2.1" />
        <ellipse cx="20" cy="18" rx="5.5" ry="12" fill="none" stroke={INK} strokeWidth="1.7" />
        <path d="M8.5 18 H31.5" stroke={INK} strokeWidth="1.7" />
        <path d="M10.5 12.5 H29.5" stroke={BLUE} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M10.5 23.5 H29.5" stroke={BLUE} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "sparkle") {
    return (
      <svg viewBox="0 0 44 36" {...fit}>
        <rect x="6" y="13" width="32" height="10" rx="5" fill={WHITE} stroke={WHITE} strokeWidth="6" />
        <circle cx="28" cy="18" r="7" fill={WHITE} stroke={WHITE} strokeWidth="6" />
        <rect x="6" y="13" width="32" height="10" rx="5" fill="#eef3ff" stroke={INK} strokeWidth="2.1" />
        <rect x="6" y="13" width="22" height="10" rx="5" fill={BLUE} stroke={INK} strokeWidth="2.1" />
        <circle cx="28" cy="18" r="7" fill={WHITE} stroke={INK} strokeWidth="2.1" />
        <circle cx="28" cy="18" r="2.2" fill={BLUE} />
      </svg>
    );
  }

  if (kind === "compass") {
    return (
      <svg viewBox="0 0 40 36" {...fit}>
        <circle cx="20" cy="18" r="12" fill={WHITE} stroke={WHITE} strokeWidth="6" />
        <circle cx="20" cy="18" r="12" fill="#eef3ff" stroke={INK} strokeWidth="2.1" />
        <polygon points="24.5,11.5 21.2,20.2 15.5,24.5 18.8,15.8" fill={BLUE} stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
        <circle cx="20" cy="18" r="1.4" fill={WHITE} />
      </svg>
    );
  }

  if (kind === "notebook") {
    return (
      <svg viewBox="0 0 40 36" {...fit}>
        <rect x="8" y="4" width="24" height="28" rx="3" fill={WHITE} stroke={WHITE} strokeWidth="6" />
        <rect x="8" y="4" width="24" height="28" rx="3" fill="#eef3ff" stroke={INK} strokeWidth="2.1" />
        <rect x="8" y="4" width="5" height="28" rx="1.5" fill={BLUE} stroke={INK} strokeWidth="2.1" />
        <path d="M16.5 11.5 H27.5 M16.5 17 H27.5 M16.5 22.5 H24" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "quill") {
    return (
      <svg viewBox="0 0 40 36" {...fit}>
        <path
          d="M29 5 L19 15 L14 27 L26 22 L36 12 Z"
          fill={WHITE}
          stroke={WHITE}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          d="M29 5 L19 15 L14 27 L26 22 L36 12 Z"
          fill="#eef3ff"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path d="M14 27 L21 20" stroke={BLUE} strokeWidth="2" strokeLinecap="round" />
        <circle cx="22.5" cy="18.5" r="1.8" fill={BLUE} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 44 40" {...fit}>
      <path
        d="M12 22.5 C 7 22.5, 3.6 19.4, 3.9 15.8 C 4.1 12.6, 6.9 10.2, 10.2 10.1 C 11.3 6.5, 14.7 4.3, 18.5 4.7 C 22.3 5.1, 25.2 7.9, 25.9 11.5 C 29.7 10.9, 33.2 13.1, 33.9 16.6 C 34.5 19.8, 32.3 22.5, 28.8 22.5 C 24 23.4, 16 23.4, 12 22.5 Z"
        fill={WHITE}
        stroke={WHITE}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <circle cx="33.2" cy="29.4" r="3.1" fill={WHITE} stroke={WHITE} strokeWidth="5" />
      <circle cx="38.2" cy="35.4" r="1.7" fill={WHITE} stroke={WHITE} strokeWidth="5" />
      <path
        d="M12 22.5 C 7 22.5, 3.6 19.4, 3.9 15.8 C 4.1 12.6, 6.9 10.2, 10.2 10.1 C 11.3 6.5, 14.7 4.3, 18.5 4.7 C 22.3 5.1, 25.2 7.9, 25.9 11.5 C 29.7 10.9, 33.2 13.1, 33.9 16.6 C 34.5 19.8, 32.3 22.5, 28.8 22.5 C 24 23.4, 16 23.4, 12 22.5 Z"
        fill="#f5f7ff"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="33.2" cy="29.4" r="3.1" fill="#f5f7ff" stroke={INK} strokeWidth="1.8" />
      <circle cx="38.2" cy="35.4" r="1.7" fill={BLUE} stroke={INK} strokeWidth="1.4" />
      <circle cx="13.4" cy="16.4" r="1.8" fill={BLUE} />
      <circle cx="19" cy="16.4" r="1.8" fill={INK} opacity="0.55" />
      <circle cx="24.6" cy="16.4" r="1.8" fill={INK} opacity="0.28" />
      <path
        d="M11.4 12.9 C 12.2 10.6, 13.8 9, 15.8 8.2"
        fill="none"
        stroke={INK}
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.26"
      />
    </svg>
  );
};
