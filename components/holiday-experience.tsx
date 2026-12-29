"use client";

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import { flushSync } from "react-dom";
import { motion, useSpring, useTransform } from "motion/react";

const NOTE_SCALE = [
  1046.5, 1174.66, 1318.51, 1567.98, 1760, 2093, 2349.32,
];

const BULB_COLORS = [
  { core: "#fffbeb", mid: "#fde68a", edge: "#f59e0b" },
  { core: "#ffffff", mid: "#fef3c7", edge: "#fbbf24" },
  { core: "#fff7ed", mid: "#fed7aa", edge: "#f97316" },
  { core: "#fffbeb", mid: "#fde68a", edge: "#eab308" },
  { core: "#ffffff", mid: "#fef3c7", edge: "#fbbf24" },
  { core: "#fff1f2", mid: "#fecdd3", edge: "#fb7185" },
  { core: "#fffbeb", mid: "#fde68a", edge: "#f59e0b" },
  { core: "#ffffff", mid: "#fef3c7", edge: "#fbbf24" },
];

const BULB_POS_DESKTOP = [
  0.06, 0.16, 0.26, 0.37, 0.48, 0.59, 0.7, 0.83, 0.94,
];
const BULB_POS_MOBILE = [0.08, 0.22, 0.36, 0.5, 0.66, 0.8];

const EVE_STORAGE_KEY = "holiday-eve-mode";

const wireY = (t: number, sag: number) =>
  (1 - t) * (1 - t) * 2 + 2 * (1 - t) * t * (2 * sag) + t * t * 2;

/* ------------------------------------------------------------------ */
/* Small synth kit (Web Audio)                                         */
/* ------------------------------------------------------------------ */

let audioCtx: AudioContext | null = null;

function primeAudio() {
  try {
    if (audioCtx) return;
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (Ctor) audioCtx = new Ctor();
  } catch {}
}

function getAudio(): AudioContext | null {
  try {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    if (!audioCtx) audioCtx = new Ctor();
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    return audioCtx;
  } catch {
    return null;
  }
}

function playNote(freq: number, gain = 0.022, duration = 0.45) {
  try {
    const ctx = getAudio();
    if (!ctx || ctx.state !== "running") return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const vol = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, t);
    vol.gain.setValueAtTime(1e-4, t);
    vol.gain.exponentialRampToValueAtTime(gain, t + 0.014);
    vol.gain.exponentialRampToValueAtTime(1e-4, t + duration);
    osc.connect(vol);
    vol.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  } catch {}
}

function playSequence(notes: number[], step = 85, gain = 0.022) {
  notes.forEach((freq, index) => {
    window.setTimeout(() => playNote(freq, gain, 0.55), index * step);
  });
}

function playClick() {
  try {
    const ctx = getAudio();
    if (!ctx || ctx.state !== "running") return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const vol = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(720, t);
    osc.frequency.exponentialRampToValueAtTime(260, t + 0.045);
    vol.gain.setValueAtTime(0.055, t);
    vol.gain.exponentialRampToValueAtTime(1e-4, t + 0.06);
    osc.connect(vol);
    vol.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.075);
  } catch {}
}

/* ------------------------------------------------------------------ */
/* Interactive snow canvas                                             */
/* ------------------------------------------------------------------ */

export type HolidaySnowHandle = {
  burst: (
    x: number,
    y: number,
    count?: number,
    radial?: boolean,
    warm?: boolean,
  ) => void;
  gust: (kind?: "breeze" | "shake") => void;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  depth: number;
  baseOpacity: number;
  rotation: number;
  spin: number;
  flutterAmp: number;
  flutterFreq: number;
  flutterPhase: number;
  isCrystal: boolean;
  isWarm: boolean;
  transient?: boolean;
};

const CRYSTAL_SVG = (color: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"><line x1="2" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>`;

function makeBlob(rgb: string): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 32;
  c.height = 32;
  const ctx = c.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(16, 16, 1, 16, 16, 15);
    g.addColorStop(0, `rgba(${rgb}, 0.95)`);
    g.addColorStop(0.55, `rgba(${rgb}, 0.45)`);
    g.addColorStop(1, `rgba(${rgb}, 0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 32, 32);
  }
  return c;
}

const SnowCanvas = forwardRef<HolidaySnowHandle, { eveMode: boolean }>(
  function SnowCanvas({ eveMode }, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const eveRef = useRef(eveMode);
    const burstRef = useRef<HolidaySnowHandle["burst"]>(() => {});
    const gustRef = useRef<HolidaySnowHandle["gust"]>(() => {});

    useEffect(() => {
      eveRef.current = eveMode;
    }, [eveMode]);

    useImperativeHandle(
      ref,
      () => ({
        burst: (x, y, count, radial, warm) =>
          burstRef.current(x, y, count, radial, warm),
        gust: (kind) => gustRef.current(kind),
      }),
      [],
    );

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      let w = window.innerWidth;
      let h = window.innerHeight;
      let mobile = w < 768;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);

      const crystalCool = document.createElement("img");
      crystalCool.src = `data:image/svg+xml;utf8,${encodeURIComponent(
        CRYSTAL_SVG("#94a3b8"),
      )}`;
      const crystalWarm = document.createElement("img");
      crystalWarm.src = `data:image/svg+xml;utf8,${encodeURIComponent(
        CRYSTAL_SVG("#FFFBF4"),
      )}`;

      const coolBlob = makeBlob("148, 163, 184");
      const creamBlob = makeBlob("255, 251, 244");
      const warmBlob = makeBlob("253, 230, 138");

      const particles: Particle[] = [];

      const createParticle = (initial = false): Particle => {
        const depth = Math.random() * Math.random() * 0.65 + 0.35 * Math.random();
        const crystalChance = Math.random() < (mobile ? 0.14 : 0.18);
        const warmChance = !crystalChance && Math.random() < 0.24;
        const size =
          (crystalChance ? 9 + 8 * depth : 3.5 + 5.5 * depth) *
          (mobile ? 0.78 : 1);
        const scale = mobile ? 0.68 : 1;
        return {
          x: Math.random() * (w + 120) - 60,
          y: initial ? Math.random() * h : -size - 80 * Math.random(),
          vx: (Math.random() - 0.5) * (mobile ? 6 : 10),
          vy:
            (18 + 42 * depth) * scale * (0.85 + 0.3 * Math.random()),
          size,
          depth,
          baseOpacity: crystalChance
            ? (0.24 + 0.28 * depth) * (mobile ? 0.85 : 1)
            : (0.26 + 0.36 * depth) * (mobile ? 0.85 : 1),
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * (0.45 + 0.8 * depth),
          flutterAmp: (8 + 18 * Math.random()) * (mobile ? 0.55 : 1),
          flutterFreq: 0.5 + 0.9 * Math.random(),
          flutterPhase: Math.random() * Math.PI * 2,
          isCrystal: crystalChance,
          isWarm: warmChance,
        };
      };

      const targetCount = () => {
        if (mobile) {
          return Math.min(20, Math.max(14, Math.floor((w * h) / 18000)));
        }
        return Math.min(85, Math.max(40, Math.floor((w * h) / 19000)));
      };

      const syncParticles = () => {
        const target = targetCount();
        const current = particles.filter((p) => !p.transient).length;
        if (current < target) {
          for (let i = 0; i < target - current; i++) {
            particles.push(createParticle(true));
          }
        } else if (current > target) {
          let toRemove = current - target;
          for (let i = particles.length - 1; i >= 0 && toRemove > 0; i--) {
            if (!particles[i].transient) {
              particles.splice(i, 1);
              toRemove--;
            }
          }
        }
      };

      const resize = () => {
        w = window.innerWidth;
        h = window.innerHeight;
        mobile = w < 768;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        syncParticles();
      };

      const spawnBurst: HolidaySnowHandle["burst"] = (
        x,
        y,
        count = 8,
        radial = false,
        warm = false,
      ) => {
        const max = mobile ? 85 : 200;
        const scale = mobile ? 0.82 : 1;
        for (let i = 0; i < count && particles.length <= max; i++) {
          const angle = radial
            ? -Math.PI * (0.12 + 0.76 * Math.random())
            : Math.random() * Math.PI * 2;
          const speed = radial
            ? 45 + 85 * Math.random()
            : 35 + 95 * Math.random();
          const depth = 0.35 + 0.65 * Math.random();
          const crystal = !warm && Math.random() < (radial ? 0.45 : 0.35);
          particles.push({
            x: x + (Math.random() - 0.5) * (radial ? 24 : 8),
            y: y + (Math.random() - 0.5) * 8,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - (radial ? 15 : 25),
            size: (crystal ? 9 + 7 * depth : 3.5 + 5 * depth) * scale,
            depth,
            baseOpacity: 0.35 + 0.34 * depth,
            rotation: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 2.5,
            flutterAmp: (10 + 16 * Math.random()) * (mobile ? 0.6 : 1),
            flutterFreq: 0.6 + Math.random(),
            flutterPhase: Math.random() * Math.PI * 2,
            isCrystal: crystal,
            isWarm: warm || Math.random() < 0.4,
            transient: true,
          });
        }
      };

      const gust = (kind: "breeze" | "shake" = "breeze") => {
        const max = mobile ? 95 : 220;
        for (const p of particles) {
          if (kind === "shake") {
            p.vx += (Math.random() - 0.5) * 260 * (0.5 + p.depth);
            p.vy -= (90 + 160 * Math.random()) * (0.5 + p.depth);
            p.spin += (Math.random() - 0.5) * 4;
          } else {
            p.vx += (115 + 85 * Math.random()) * (0.45 + p.depth);
            p.vy -= (20 + 45 * Math.random()) * p.depth;
          }
        }
        const added =
          kind === "shake" ? (mobile ? 16 : 34) : mobile ? 10 : 18;
        for (let i = 0; i < added && particles.length <= max; i++) {
          const p = createParticle(kind === "shake");
          p.transient = true;
          p.vy =
            kind === "shake"
              ? -(40 + 110 * Math.random())
              : p.vy;
          p.vx =
            kind === "shake"
              ? (Math.random() - 0.5) * 200
              : 95 + 90 * Math.random();
          particles.push(p);
        }
      };

      const pointer = {
        x: -9999,
        y: -9999,
        vx: 0,
        vy: 0,
        active: false,
        down: false,
        downTime: 0,
      };

      const onPointerMove = (e: PointerEvent) => {
        pointer.vx = e.clientX - pointer.x;
        pointer.vy = e.clientY - pointer.y;
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      };

      const onPointerDown = (e: PointerEvent) => {
        const target = e.target;
        if (
          target instanceof Element &&
          target.closest(
            "button, a, input, textarea, [data-interactive-ui]",
          )
        ) {
          return;
        }
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
        pointer.down = true;
        pointer.downTime = performance.now();
      };

      const onPointerUp = (e: PointerEvent) => {
        if (!pointer.down) return;
        const elapsed = performance.now() - pointer.downTime;
        pointer.down = false;
        if (elapsed < 240) {
          spawnBurst(e.clientX, e.clientY, mobile ? 6 : 8);
        } else {
          for (const p of particles) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 160 && dist > 1) {
              const push = (1 - dist / 160) * 140;
              p.vx += (dx / dist) * push;
              p.vy += (dy / dist) * push;
            }
          }
        }
        if (e.pointerType === "touch") pointer.active = false;
      };

      const onPointerLeave = () => {
        pointer.active = false;
        pointer.down = false;
      };

      let raf = 0;
      let last = performance.now();
      let time = 0;

      const smoothstep = (edge0: number, edge1: number, x: number) => {
        const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
        return t * t * (3 - 2 * t);
      };

      const draw = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;

        /* Keep the reveal buttery: freeze the snow during the theme wipe. */
        if (document.documentElement.classList.contains("theme-vt-active")) {
          if (!reduced) raf = requestAnimationFrame(draw);
          return;
        }

        time += dt;

        const eve = eveRef.current;
        const crystal = eve ? crystalWarm : crystalCool;
        ctx.clearRect(0, 0, w, h);

        const wind =
          (14 * Math.sin(0.17 * time) +
            8 * Math.sin(0.41 * time + 1.4) +
            4 * Math.sin(0.83 * time + 2.8) +
            6) *
          (mobile ? 0.55 : 1);
        const influence = Math.min(310, 0.38 * w);
        const center = w / 2;
        const speedScale = mobile ? 0.68 : 1;

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          const drift =
            wind +
            Math.sin(time * p.flutterFreq + p.flutterPhase) * p.flutterAmp;
          const desiredVx = drift * (0.45 + 0.7 * p.depth);
          p.vx += (desiredVx - p.vx) * Math.min(1, 1.9 * dt);

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (pointer.down) {
              if (distSq < 32400 && distSq > 4) {
                const dist = Math.sqrt(distSq);
                const strength =
                  (1 - dist / 180) * (0.6 + 0.6 * p.depth);
                const nx = -dy / dist;
                const ny = dx / dist;
                p.vx +=
                  (280 * nx - (dx / dist) * 120) * strength * dt;
                p.vy +=
                  (280 * ny - (dy / dist) * 120) * strength * dt;
                p.spin += 0.12 * strength;
              }
            } else if (distSq < 10000 && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const strength =
                (1 - dist / 100) * (0.5 + 0.7 * p.depth);
              p.vx += (dx / dist) * strength * 34 * dt + pointer.vx * strength * 0.06;
              p.vy += (dy / dist) * strength * 14 * dt;
            }
          }

          const targetVy = (18 + 42 * p.depth) * speedScale;
          p.vy += (targetVy - p.vy) * Math.min(1, 1.6 * dt);
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.rotation += (p.spin + 0.006 * p.vx) * dt;

          if (p.y > h + p.size + 20) {
            if (p.transient) {
              particles.splice(i, 1);
              continue;
            }
            particles[i] = createParticle(false);
            continue;
          }
          if (p.x > w + p.size + 40) p.x = -p.size - 20;
          if (p.x < -p.size - 40) p.x = w + p.size + 20;

          const edgeFade = smoothstep(
            0.55 * influence,
            1.3 * influence,
            Math.abs(p.x - center),
          );
          const warmPulse =
            eve && p.isWarm
              ? 0.65 + 0.35 * Math.sin(2.4 * time + p.flutterPhase)
              : 1;
          const alpha =
            (p.transient
              ? p.baseOpacity * (0.76 + 0.24 * edgeFade)
              : mobile
                ? p.baseOpacity * (0.2 + 0.55 * edgeFade)
                : p.baseOpacity * (0.3 + 0.7 * edgeFade)) * warmPulse;
          const size = p.size * (0.8 + 0.2 * edgeFade);

          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(p.x, p.y);
          if (p.isCrystal && crystal.complete && crystal.naturalWidth > 0) {
            ctx.rotate(p.rotation);
            ctx.drawImage(crystal, -size / 2, -size / 2, size, size);
          } else {
            const sprite = eve
              ? p.isWarm
                ? warmBlob
                : creamBlob
              : coolBlob;
            ctx.drawImage(sprite, -size / 2, -size / 2, size, size);
          }
          ctx.restore();
        }

        if (!reduced) raf = requestAnimationFrame(draw);
      };

      burstRef.current = spawnBurst;
      gustRef.current = gust;

      resize();
      window.addEventListener("resize", resize);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("pointerleave", onPointerLeave);

      raf = requestAnimationFrame(draw);

      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointerleave", onPointerLeave);
        burstRef.current = () => {};
        gustRef.current = () => {};
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[2] select-none"
      />
    );
  },
);

/* ------------------------------------------------------------------ */
/* Hanging bulb string                                                 */
/* ------------------------------------------------------------------ */

function BulbDefs({ prefix }: { prefix: string }) {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        {BULB_COLORS.map((c, index) => (
          <React.Fragment key={index}>
            <radialGradient
              id={`${prefix}bulb-halo-wide-${index}`}
              cx="50%"
              cy="50%"
              r="50%"
            >
              <stop offset="0%" stopColor={c.mid} stopOpacity="0.62" />
              <stop offset="45%" stopColor={c.edge} stopOpacity="0.2" />
              <stop offset="100%" stopColor={c.edge} stopOpacity="0" />
            </radialGradient>
            <radialGradient
              id={`${prefix}bulb-halo-core-${index}`}
              cx="50%"
              cy="50%"
              r="50%"
            >
              <stop offset="0%" stopColor={c.core} stopOpacity="0.96" />
              <stop offset="55%" stopColor={c.mid} stopOpacity="0.48" />
              <stop offset="100%" stopColor={c.edge} stopOpacity="0" />
            </radialGradient>
            <radialGradient
              id={`${prefix}bulb-lit-${index}`}
              cx="44%"
              cy="36%"
              r="62%"
            >
              <stop offset="0%" stopColor={c.core} />
              <stop offset="52%" stopColor={c.mid} />
              <stop offset="100%" stopColor={c.edge} />
            </radialGradient>
          </React.Fragment>
        ))}
        <radialGradient id={`${prefix}bulb-day-glass`} cx="36%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="56%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </radialGradient>
        <linearGradient id={`${prefix}bulb-cap-metal`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="45%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Bulb({
  t,
  index,
  sag,
  eveMode,
  trigger,
  wireStroke,
  prefix,
  onPluck,
}: {
  t: number;
  index: number;
  sag: number;
  eveMode: boolean;
  trigger: number;
  wireStroke: string;
  prefix: string;
  onPluck: (index: number) => void;
}) {
  const gRef = useRef<SVGGElement>(null);
  const colorIdx = index % BULB_COLORS.length;
  const top = wireY(t, sag);
  const lit = eveMode;
  const flash = trigger > 0;

  useEffect(() => {
    if (!trigger) return;
    const g = gRef.current;
    if (!g) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof g.animate !== "function") return;
    g.animate(
      [
        { transform: "rotate(0deg)" },
        { transform: "rotate(15deg)" },
        { transform: "rotate(-11deg)" },
        { transform: "rotate(6deg)" },
        { transform: "rotate(-2.5deg)" },
        { transform: "rotate(0deg)" },
      ],
      { duration: 1050, easing: "ease-out" },
    );
  }, [trigger]);

  const haloStyle = lit
    ? {
        animationDuration: `${2.5 + (index % 3) * 0.65}s`,
        animationDelay: `${0.28 * index}s`,
      }
    : undefined;

  return (
    <div
      style={{ left: `${100 * t}%`, top: `${top}px` }}
      className="pointer-events-none absolute -translate-x-1/2"
    >
      <svg
        width="56"
        height="48"
        viewBox="-28 -4 56 48"
        className="block overflow-visible"
        aria-hidden="true"
      >
        <g
          ref={gRef}
          data-interactive-ui="true"
          className="pointer-events-auto cursor-pointer"
          style={{ transformOrigin: "0px 0px" }}
          onMouseEnter={() => onPluck(index)}
          onPointerDown={(e) => {
            e.stopPropagation();
            onPluck(index);
          }}
        >
          <circle cx="0" cy="11" r="16" fill="transparent" />
          {(lit || flash) && (
            <>
              <circle
                key={`wide-${trigger}-${lit}`}
                cx="0"
                cy="12.5"
                r={lit ? 28 : 16}
                fill={`url(#${prefix}bulb-halo-wide-${colorIdx})`}
                className={lit ? "bulb-halo-live" : "bulb-halo-flash"}
                style={haloStyle}
              />
              <circle
                key={`core-${trigger}-${lit}`}
                cx="0"
                cy="12"
                r={lit ? 11.5 : 7}
                fill={`url(#${prefix}bulb-halo-core-${colorIdx})`}
                className={lit ? "bulb-halo-live" : "bulb-halo-flash"}
                style={haloStyle}
              />
            </>
          )}
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="3.8"
            stroke={wireStroke}
            strokeWidth="1.05"
          />
          <rect
            x="-2.4"
            y="3.2"
            width="4.8"
            height="3.6"
            rx="1"
            fill={`url(#${prefix}bulb-cap-metal)`}
          />
          <line
            x1="-2.2"
            y1="5.1"
            x2="2.2"
            y2="5.1"
            stroke="rgba(15,23,42,0.22)"
            strokeWidth="0.55"
          />
          <path
            d="M -2 6.6 C -4.4 9.1, -4.2 14.9, 0 16 C 4.2 14.9, 4.4 9.1, 2 6.6 Z"
            fill={
              lit
                ? `url(#${prefix}bulb-lit-${colorIdx})`
                : `url(#${prefix}bulb-day-glass)`
            }
            stroke={
              lit ? "rgba(255, 251, 244, 0.45)" : "rgba(100, 116, 139, 0.42)"
            }
            strokeWidth="0.65"
          />
          <path
            d="M -0.9 8.1 L 0 11.7 L 0.9 8.1"
            fill="none"
            stroke={lit ? "#ffffff" : "rgba(100, 116, 139, 0.36)"}
            strokeWidth="0.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M -1.95 9.1 C -2.45 10.6, -2.15 12.3, -1.35 13.3"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.95"
            strokeWidth="0.75"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pull-down ornament globe + theme toggle                             */
/* ------------------------------------------------------------------ */

function Ornament({
  variant,
  eveMode,
  pull,
  onToggle,
}: {
  variant: "desktop" | "mobile";
  eveMode: boolean;
  pull: ReturnType<typeof useSpring>;
  onToggle: (x: number, y: number) => void;
}) {
  const desktop = variant === "desktop";
  const stringLength = useTransform(pull, (v) => 30 + v);
  const drag = useRef({
    active: false,
    startY: 0,
    triggered: false,
    moved: false,
  });
  const [dragging, setDragging] = useState(false);
  const releasedRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (releasedRef.current) window.clearTimeout(releasedRef.current);
    },
    [],
  );

  const handleDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = {
      active: true,
      startY: e.clientY,
      triggered: false,
      moved: false,
    };
    setDragging(true);
  };

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!drag.current.active) return;
    const delta = e.clientY - drag.current.startY;
    if (Math.abs(delta) > 5) drag.current.moved = true;
    const clamped = Math.max(0, Math.min(46, 0.65 * delta));
    pull.set(clamped);
    if (clamped >= 24 && !drag.current.triggered) {
      drag.current.triggered = true;
      onToggle(e.clientX, e.clientY);
    }
  };

  const handleUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!drag.current.active) return;
    const { moved, triggered } = drag.current;
    drag.current.active = false;
    setDragging(false);
    if (moved || triggered) {
      pull.set(0);
      return;
    }
    pull.set(16);
    releasedRef.current = window.setTimeout(() => pull.set(0), 110) as unknown as number;
    const rect = e.currentTarget.getBoundingClientRect();
    onToggle(rect.left + rect.width / 2, rect.top + rect.height / 2);
  };

  const wireColor = eveMode
    ? "rgba(253, 230, 138, 0.62)"
    : "rgba(100, 116, 139, 0.55)";
  const noteColor = eveMode
    ? "rgba(253, 230, 138, 0.78)"
    : "rgba(30, 58, 138, 0.58)";

  return (
    <div
      style={{ left: "calc(100% - 36px)", top: "2px" }}
      className="pointer-events-none absolute -translate-x-1/2"
    >
      <svg
        width="48"
        height={desktop ? 112 : 96}
        viewBox={desktop ? "0 0 48 112" : "0 0 48 96"}
        className="overflow-visible"
        aria-hidden="true"
      >
        <motion.line
          x1="24"
          y1="0"
          x2="24"
          y2={stringLength}
          stroke={wireColor}
          strokeWidth="1.1"
          strokeDasharray="2.5 2"
        />
      </svg>
      <div
        style={{ top: desktop ? 30 : 34, opacity: dragging ? 0.65 : 0.92 }}
        className="pointer-events-none absolute right-[44px] flex items-center gap-1 whitespace-nowrap"
      >
        <span
          className={`font-notes text-[12px] tracking-tight ${
            eveMode ? "text-[#FFFBF4]/85" : "text-neutral-500"
          }`}
        >
          {eveMode ? "pull for morning" : "pull for eve"}
        </span>
        <svg
          width="34"
          height="22"
          viewBox="0 0 34 22"
          fill="none"
          className="mt-1 shrink-0 overflow-visible"
          aria-hidden="true"
        >
          <path
            d="M 2 6 C 10.5 1.5, 20.5 4.5, 29.5 13.5"
            stroke={noteColor}
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <path
            d="M 24.5 13.8 L 30 14 L 28.8 8.6"
            stroke={noteColor}
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div
        className="pointer-events-auto absolute left-1/2 -translate-x-1/2"
        style={{ top: 30 }}
      >
        <motion.div style={{ y: pull }}>
          <button
            type="button"
            data-interactive-ui="true"
            aria-label={
              eveMode
                ? "Pull ornament down to return to winter morning"
                : "Pull ornament down to turn on Christmas Eve mode"
            }
            onPointerDown={handleDown}
            onPointerMove={handleMove}
            onPointerUp={handleUp}
            onPointerCancel={handleUp}
            onClick={(e) => {
              if (e.detail !== 0) return;
              const rect = e.currentTarget.getBoundingClientRect();
              onToggle(
                rect.left + rect.width / 2,
                rect.top + rect.height / 2,
              );
            }}
            className={`group relative flex h-11 w-11 touch-none items-center justify-center rounded-full focus:outline-none ${
              desktop ? "cursor-grab" : "cursor-ns-resize"
            }`}
          >
            <span
              className={`pointer-events-none absolute inset-0 rounded-full transition-transform duration-300 ${
                eveMode
                  ? "scale-115 bg-[#fde68a]/25 blur-md"
                  : "bg-[#1e3a8a]/0 blur-sm group-hover:bg-[#1e3a8a]/10"
              }`}
            />
            <Image
              src="/holiday/globe.webp"
              alt=""
              width={36}
              height={36}
              draggable={false}
              className="relative h-9 w-9 object-contain drop-shadow-[0_4px_8px_rgba(15,23,42,0.22)] transition-transform duration-200 group-hover:scale-105"
            />
          </button>
        </motion.div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Root holiday experience                                             */
/* ------------------------------------------------------------------ */

export function HolidayExperience() {
  const [eveMode, setEveMode] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [triggers, setTriggers] = useState<number[]>(() => Array(9).fill(0));

  const snowRef = useRef<HolidaySnowHandle>(null);
  const pull = useSpring(0, { stiffness: 310, damping: 16, mass: 0.78 });
  const eveRef = useRef(eveMode);
  const plucked = useRef<Set<number>>(new Set());
  const pluckClearTimer = useRef<number | null>(null);
  const lastMelody = useRef(0);
  const vtBusy = useRef(false);
  const messageTimer = useRef<number | null>(null);

  const showMessage = useCallback((text: string, duration = 2600) => {
    setMessage(text);
    if (messageTimer.current) window.clearTimeout(messageTimer.current);
    messageTimer.current = window.setTimeout(
      () => setMessage(null),
      duration,
    ) as unknown as number;
  }, []);

  /* --- theme application (light vars <-> Christmas Eve night) --- */

  const applyTheme = useCallback((on: boolean) => {
    eveRef.current = on;
    const root = document.documentElement;
    /* Drop any inline overrides left by older builds/settings. */
    root.style.removeProperty("--theme-bg");
    root.style.removeProperty("--foreground");
    root.style.removeProperty("--primary");
    root.style.removeProperty("--muted-foreground");
    root.style.removeProperty("background-color");
    if (on) root.classList.add("eve-mode", "dark");
    else root.classList.remove("eve-mode", "dark");
  }, []);

  useLayoutEffect(() => {
    applyTheme(eveMode);
  }, [eveMode, applyTheme]);

  useEffect(() => {
    primeAudio();
    try {
      if (localStorage.getItem(EVE_STORAGE_KEY) === "1") {
        setEveMode(true);
      }
    } catch {}
  }, []);

  useEffect(
    () => () => {
      if (pluckClearTimer.current) window.clearTimeout(pluckClearTimer.current);
      if (messageTimer.current) window.clearTimeout(messageTimer.current);
    },
    [],
  );

  /* --- bulb plucking --- */

  const pluck = useCallback(
    (index: number) => {
      const mobile = window.innerWidth < 768;
      const positions = mobile ? BULB_POS_MOBILE : BULB_POS_DESKTOP;
      const sag = mobile ? 10 : 14;
      const t = positions[index] ?? positions[0];
      const x = t * window.innerWidth;
      const y = wireY(t, sag) + 10;

      setTriggers((prev) => {
        const next = [...prev];
        next[index] = (next[index] ?? 0) + 1;
        return next;
      });

      playNote(NOTE_SCALE[index % NOTE_SCALE.length], 0.019, 0.42);
      snowRef.current?.burst(x, y, 4, false, eveRef.current);

      const set = plucked.current;
      set.add(index);
      if (pluckClearTimer.current) {
        window.clearTimeout(pluckClearTimer.current);
      }
      pluckClearTimer.current = window.setTimeout(() => {
        plucked.current.clear();
      }, 2400) as unknown as number;

      const now = performance.now();
      const threshold = mobile ? 4 : 5;
      if (set.size >= threshold && now - lastMelody.current > 3500) {
        lastMelody.current = now;
        plucked.current.clear();
        showMessage("quiet little winter tune", 2600);
        playSequence([1318.51, 1318.51, 1318.51, 1567.98, 2093], 105, 0.022);

        const all = mobile ? BULB_POS_MOBILE : BULB_POS_DESKTOP;
        all.forEach((pos, i) => {
          window.setTimeout(() => {
            setTriggers((prev) => {
              const next = [...prev];
              next[i] = (next[i] ?? 0) + 1;
              return next;
            });
            snowRef.current?.burst(
              pos * window.innerWidth,
              wireY(pos, sag) + 12,
              6,
              false,
              true,
            );
          }, 80 * i);
        });
      }
    },
    [showMessage],
  );

  /* --- globe toggle with a circular view-transition reveal --- */

  const toggleEveMode = useCallback((clickX: number, clickY: number) => {
    const next = !eveRef.current;

    playClick();
    playSequence(
      next ? [1318.51, 1760] : [1046.5, 783.99],
      85,
      0.025,
    );
    snowRef.current?.burst(clickX, clickY, 18, false, next);

    try {
      localStorage.setItem(EVE_STORAGE_KEY, next ? "1" : "0");
    } catch {}

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => {
        ready: Promise<void>;
        finished: Promise<void>;
      };
    };

    if (!doc.startViewTransition || reduced || vtBusy.current) {
      setEveMode(next);
      return;
    }

    vtBusy.current = true;
    document.documentElement.classList.add("theme-vt-active");
    try {
      const radius = Math.hypot(
        Math.max(clickX, window.innerWidth - clickX),
        Math.max(clickY, window.innerHeight - clickY),
      );
      const transition = doc.startViewTransition(() => {
        flushSync(() => setEveMode(next));
      });
      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${clickX}px ${clickY}px)`,
                `circle(${radius}px at ${clickX}px ${clickY}px)`,
              ],
            },
            {
              duration: 660,
              easing: "cubic-bezier(0.45, 0, 0.25, 1)",
              pseudoElement: "::view-transition-new(root)",
            } as KeyframeAnimationOptions & { pseudoElement: string },
          );
        })
        .catch(() => {});
      transition.finished
        .finally(() => {
          document.documentElement.classList.remove("theme-vt-active");
          vtBusy.current = false;
        })
        .catch(() => {});
    } catch {
      document.documentElement.classList.remove("theme-vt-active");
      vtBusy.current = false;
      setEveMode(next);
    }
  }, []);

  /* --- keyboard easter egg --- */

  useEffect(() => {
    let buffer = "";
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.repeat ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement ||
        (e.target instanceof HTMLElement && e.target.isContentEditable)
      ) {
        return;
      }
      if (e.key.length !== 1) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-8);
      if (buffer.endsWith("snow") || buffer.endsWith("xmas")) {
        buffer = "";
        snowRef.current?.gust("shake");
        playSequence([1046.5, 1318.51, 1567.98, 2093], 65, 0.022);
        showMessage("happy holidays from Islamabad :)", 3200);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showMessage]);

  const wireStroke = eveMode
    ? "rgba(255, 251, 244, 0.34)"
    : "rgba(71, 85, 105, 0.34)";

  return (
    <>
      {eveMode && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[1]"
          style={{
            background:
              "radial-gradient(ellipse 72% 34% at 50% 0%, rgba(253, 230, 138, 0.12), transparent 70%), radial-gradient(circle at 50% 50%, transparent 45%, rgba(12, 22, 68, 0.32) 100%)",
          }}
        />
      )}

      <SnowCanvas ref={snowRef} eveMode={eveMode} />

      <div
        aria-hidden="false"
        className="holiday-topbar pointer-events-none absolute inset-x-0 top-0 z-50 select-none will-change-transform"
      >
        {/* Desktop wire */}
        <div className="relative hidden md:block">
          <BulbDefs prefix="tb-" />
          <svg
            viewBox="0 0 1000 32"
            preserveAspectRatio="none"
            className="block h-[32px] w-full overflow-visible"
            aria-hidden="true"
          >
            <path
              d="M 0 3.2 Q 500 29.5 1000 3.2"
              fill="none"
              vectorEffect="non-scaling-stroke"
              stroke={
                eveMode
                  ? "rgba(10, 22, 56, 0.38)"
                  : "rgba(148, 163, 184, 0.16)"
              }
              strokeWidth="2"
            />
            <path
              d="M 0 2 Q 500 28 1000 2"
              fill="none"
              vectorEffect="non-scaling-stroke"
              stroke={wireStroke}
              strokeWidth="1.25"
            />
          </svg>
          {BULB_POS_DESKTOP.map((t, index) => (
            <Bulb
              key={index}
              t={t}
              index={index}
              sag={14}
              eveMode={eveMode}
              trigger={triggers[index] ?? 0}
              wireStroke={wireStroke}
              prefix="tb-"
              onPluck={pluck}
            />
          ))}
          <Ornament
            variant="desktop"
            eveMode={eveMode}
            pull={pull}
            onToggle={toggleEveMode}
          />
        </div>

        {/* Mobile wire */}
        <div className="relative block md:hidden">
          <BulbDefs prefix="mb-" />
          <svg
            viewBox="0 0 1000 24"
            preserveAspectRatio="none"
            className="block h-[24px] w-full overflow-visible"
            aria-hidden="true"
          >
            <path
              d="M 0 3.2 Q 500 21.5 1000 3.2"
              fill="none"
              vectorEffect="non-scaling-stroke"
              stroke={
                eveMode
                  ? "rgba(10, 22, 56, 0.38)"
                  : "rgba(148, 163, 184, 0.16)"
              }
              strokeWidth="2"
            />
            <path
              d="M 0 2 Q 500 20 1000 2"
              fill="none"
              vectorEffect="non-scaling-stroke"
              stroke={wireStroke}
              strokeWidth="1.25"
            />
          </svg>
          {BULB_POS_MOBILE.map((t, index) => (
            <Bulb
              key={index}
              t={t}
              index={index}
              sag={10}
              eveMode={eveMode}
              trigger={triggers[index] ?? 0}
              wireStroke={wireStroke}
              prefix="mb-"
              onPluck={pluck}
            />
          ))}
          <Ornament
            variant="mobile"
            eveMode={eveMode}
            pull={pull}
            onToggle={toggleEveMode}
          />
        </div>
      </div>

      {message && (
        <div
          className={`pointer-events-none fixed bottom-4 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap font-notes text-[12px] ${
            eveMode ? "text-[#fde68a]/95" : "text-[#1e3a8a]/85"
          }`}
        >
          {message}
        </div>
      )}
    </>
  );
}
