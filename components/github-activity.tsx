"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { STAGGER_CONTAINER, FADE_UP_VARIANT } from "@/lib/motion-config";
import { HandNote } from "./hand-note";

type Contribution = { date: string; count: number; level: number };
type CalendarDay = Contribution | null;
type GitHubData = {
  user: { login: string; name: string | null; publicRepos: number; followers: number; url: string };
  stars: number;
  contributions: Contribution[];
};

const LEVELS = [0, 1, 2, 3, 4];

function createTick() {
  let ctx: AudioContext | null = null;
  return () => {
    try {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      ctx ??= new Ctor();
      if (ctx.state === "suspended") void ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;
      osc.type = "triangle";
      osc.frequency.setValueAtTime(1100, now);
      osc.frequency.exponentialRampToValueAtTime(1700, now + 0.025);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.05, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    } catch {
      // audio is optional
    }
  };
}

function formatDate(iso: string) {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

const RETURN_TRANSITION = {
  type: "spring" as const,
  visualDuration: 0.5,
  bounce: 0.4,
};
const LEAN_SPRING = { stiffness: 340, damping: 24, mass: 0.55 };

function Sticker({
  className,
  tilt = 0,
  lift = 0,
  children,
}: {
  className?: string;
  tilt?: number;
  lift?: number;
  children: React.ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const velocityX = useVelocity(x);
  const dragTilt = useSpring(
    useTransform(velocityX, [-1200, 1200], [-14, 14]),
    { stiffness: 320, damping: 28 },
  );
  const leanX = useSpring(0, LEAN_SPRING);
  const leanY = useSpring(0, LEAN_SPRING);
  const leanRotate = useSpring(0, LEAN_SPRING);
  const [dragging, setDragging] = useState(false);
  const dragEndRef = useRef(0);

  const resetLean = () => {
    leanX.set(0);
    leanY.set(0);
    leanRotate.set(0);
  };

  const sendHome = () => {
    animate(x, 0, RETURN_TRANSITION);
    animate(y, 0, RETURN_TRANSITION);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLSpanElement>) => {
    if (dragging || reduceMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    leanX.set(Math.max(-1, Math.min(1, dx)) * 5);
    leanY.set(Math.max(-1, Math.min(1, dy)) * 4);
    leanRotate.set(Math.max(-1, Math.min(1, dx)) * 5);
  };

  return (
    <motion.span
      className={className}
      style={{ x, y, marginTop: `${lift}px` }}
      drag
      dragMomentum={false}
      dragElastic={0.08}
      onDragStart={() => {
        setDragging(true);
        dragEndRef.current = 0;
        resetLean();
      }}
      onDragEnd={() => {
        setDragging(false);
        dragEndRef.current = Date.now();
        sendHome();
      }}
      onClickCapture={(event) => {
        if (Date.now() - dragEndRef.current < 250) {
          event.preventDefault();
          event.stopPropagation();
        }
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetLean}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, scale: 1.3, rotate: tilt - 10, y: -4 }
      }
      animate={{ opacity: 1, scale: 1, rotate: tilt, y: 0 }}
      whileHover={{ scale: 1.08 }}
      whileDrag={{ scale: 1.14, cursor: "grabbing" }}
      transition={{ type: "spring", visualDuration: 0.45, bounce: 0.4 }}
    >
      <motion.span
        className="stack-sticker-lean inline-flex items-center gap-1.5"
        style={{ x: leanX, y: leanY, rotate: leanRotate }}
      >
        <motion.span
          className="stack-sticker-art inline-flex items-center gap-1.5"
          style={{ rotate: dragTilt }}
        >
          {children}
        </motion.span>
      </motion.span>
    </motion.span>
  );
}

function seededRandom(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

const round2 = (value: number) => Math.round(value * 100) / 100;

export function GitHubActivity() {
  const [data, setData] = useState<GitHubData | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [markedIndex, setMarkedIndex] = useState<number | null>(null);
  const chartRef = useRef<HTMLDivElement>(null);
  const tickRef = useRef<(() => void) | null>(null);
  const lastTickIndex = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/github-data")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("request failed"))))
      .then((json: GitHubData) => {
        if (cancelled) return;
        setData(json);
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const { cells, total, endDate, startDate, columns } = useMemo(() => {
    const contributions = data?.contributions ?? [];
    if (!contributions.length) {
      return { cells: [] as CalendarDay[], total: 0, endDate: "", startDate: "", columns: 0 };
    }
    const first = contributions[0];
    const startDow = new Date(`${first.date}T00:00:00`).getDay();
    const padded: CalendarDay[] = [...Array<null>(startDow).fill(null), ...contributions];
    while (padded.length % 7 !== 0) padded.push(null);
    return {
      cells: padded,
      total: contributions.reduce((sum, c) => sum + (c.count || 0), 0),
      endDate: formatDate(contributions[contributions.length - 1].date),
      startDate: formatDate(first.date),
      columns: padded.length / 7,
    };
  }, [data]);

  const { days, cols } = useMemo(() => {
    if (!cells.length) return { days: [] as CalendarDay[], cols: 0 };
    const padded: CalendarDay[] = [...cells];
    while (padded.length % 7 !== 0) padded.push(null);
    return { days: padded, cols: padded.length / 7 };
  }, [cells]);

  const hoverIndexFromPoint = (clientX: number, clientY: number) => {
    const el = chartRef.current;
    if (!el || !cols) return;
    const rect = el.getBoundingClientRect();
    const col = Math.min(cols - 1, Math.max(0, Math.floor(((clientX - rect.left) / rect.width) * cols)));
    const row = Math.min(6, Math.max(0, Math.floor(((clientY - rect.top) / rect.height) * 7)));
    const idx = col * 7 + row;
    if (!days[idx]) {
      setActiveIndex(null);
      return;
    }
    setActiveIndex(idx);
    if (lastTickIndex.current !== idx) {
      lastTickIndex.current = idx;
      if (!tickRef.current) tickRef.current = createTick();
      tickRef.current();
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    hoverIndexFromPoint(event.clientX, event.clientY);
  };

  const handlePointerLeave = () => {
    setActiveIndex(null);
    lastTickIndex.current = null;
  };

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (activeIndex === null) {
      setMarkedIndex(null);
      return;
    }
    event.preventDefault();
    setMarkedIndex((prev) => (prev === activeIndex ? null : activeIndex));
  };

  const activeDay = activeIndex !== null ? days[activeIndex] : null;
  const tipCol = activeIndex !== null ? Math.floor(activeIndex / 7) : 0;
  const tipRow = activeIndex !== null ? activeIndex % 7 : 0;

  return (
    <motion.section
      variants={STAGGER_CONTAINER}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="writing-section flex flex-col"
    >
      <div className="hatch-strip stack-hatch shrink-0" aria-hidden="true" />

      <header className="work-header relative">
        <aside className="note-aside">
          <HandNote text="building in public" rotate={-4} />
        </aside>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-pixel text-3xl leading-none font-semibold">
            Building
          </h2>
          <Sticker
            className="stack-pill gh-sticker-btn cursor-grab touch-none"
            tilt={round2((seededRandom(7) - 0.5) * 3)}
            lift={round2((seededRandom(9) - 0.5) * 2)}
          >
            <a
              href={data?.user.url ?? "https://github.com/abnoox"}
              target="_blank"
              rel="noopener noreferrer"
              draggable={false}
              className="gh-link"
            >
              GitHub
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          </Sticker>
        </div>
      </header>

      <motion.div variants={FADE_UP_VARIANT} className="gh-building mt-5">
        {cols ? (
          <>
            <div
              ref={chartRef}
              className="gh-chart"
              role="slider"
              tabIndex={0}
              aria-label="Daily GitHub contributions"
              aria-valuemin={0}
              aria-valuemax={366}
              aria-valuenow={activeIndex ?? 366}
              aria-valuetext={activeDay ? `${activeDay.count} contributions on ${formatDate(activeDay.date)}` : undefined}
              data-marked={markedIndex !== null}
              style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              onClick={handleClick}
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft" || event.key === "ArrowRight" || event.key === "ArrowUp" || event.key === "ArrowDown") {
                  event.preventDefault();
                  setActiveIndex((prev) => {
                    const base = prev ?? days.length - 1;
                    const step = event.key === "ArrowLeft" ? -7 : event.key === "ArrowRight" ? 7 : event.key === "ArrowUp" ? -1 : 1;
                    let next = Math.min(days.length - 1, Math.max(0, base + step));
                    while (next >= 0 && next < days.length && !days[next]) next += step < 0 ? -1 : 1;
                    return next >= 0 && next < days.length ? next : base;
                  });
                } else if (event.key === "Escape") {
                  setMarkedIndex(null);
                }
              }}
            >
              {days.map((day, i) => (
                <span
                  key={i}
                  className="gh-build-cell"
                  aria-hidden="true"
                  data-level={day ? day.level : 0}
                  data-active={activeIndex === i}
                  data-printed={markedIndex === i}
                />
              ))}
              {activeDay ? (
                <span
                  className="gh-tip"
                  style={{
                    left: `${((tipCol + 0.5) / cols) * 100}%`,
                    top: `${(tipRow / 7) * 100}%`,
                  }}
                >
                  <span>
                    {activeDay.count} contribution{activeDay.count === 1 ? "" : "s"} on{" "}
                    {formatDate(activeDay.date)}
                  </span>
                </span>
              ) : null}
            </div>
            <div className="gh-caption">
              <Sticker
                className="stack-pill gh-caption-sticker cursor-grab touch-none"
                tilt={round2((seededRandom(3) - 0.5) * 4)}
                lift={round2((seededRandom(5) - 0.5) * 3)}
              >
                <span>{total.toLocaleString()} contributions</span>
              </Sticker>
              <Sticker
                className="stack-pill gh-caption-sticker cursor-grab touch-none"
                tilt={round2((seededRandom(11) - 0.5) * 4)}
                lift={round2((seededRandom(13) - 0.5) * 3)}
              >
                <span title={startDate && endDate ? `${startDate} – ${endDate}` : undefined}>
                  Through <time dateTime={data?.contributions[data.contributions.length - 1]?.date}>{endDate}</time>
                </span>
              </Sticker>
            </div>
          </>
        ) : (
          <div className="gh-empty">
            {status === "loading" ? "Loading contribution graph…" : "No contribution data available right now."}
          </div>
        )}
      </motion.div>
    </motion.section>
  );
}
