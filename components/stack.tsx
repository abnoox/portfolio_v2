"use client";

import React, { useState } from "react";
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
import { CursorIcon, NeonIcon, FirebaseIcon } from "./icons/general";
import {
  ShadcnIcon,
  RadixUiIcon,
  MantineIcon,
  ChakraUiIcon,
  DaisyUiIcon,
  BetterAuthIcon,
} from "./icons/stack-brands";
import {
  IconBrandReact,
  IconBrandNextjs,
  IconBrandAstro,
  IconBrandTypescript,
  IconBrandJavascript,
  IconBrandHtml5,
  IconBrandCss3,
  IconBrandTailwind,
  IconBrandFramerMotion,
  IconBolt,
  IconWaveSine,
  IconBrandVite,
  IconComponents,
  IconBrandNodejs,
  IconRoute,
  IconApi,
  IconBrandPython,
  IconBrandPrisma,
  IconShieldCheck,
  IconDeviceMobile,
  IconBrandReactNative,
  IconBrandSupabase,
  IconDatabase,
  IconLock,
  IconBrandMongodb,
  IconBrandGoogle,
  IconBrandVercel,
  IconBrandDocker,
  IconBrandGithub,
  IconCode,
  IconLayoutDashboard,
  IconVectorBezier,
  IconHandClick,
  IconAccessible,
  IconBrandFigma,
} from "@tabler/icons-react";

type StackItem = {
  name: string;
  color: string;
  icon: React.ReactNode;
};

type StackGroup = {
  label: string;
  items: StackItem[];
};

const GROUPS: StackGroup[] = [
  {
    label: "Design Engineering",
    items: [
      { name: "Figma", color: "#f24e1e", icon: <IconBrandFigma /> },
      { name: "Design Systems", color: "#2f6fff", icon: <IconComponents /> },
      { name: "UI/UX Design", color: "#8b5cf6", icon: <IconLayoutDashboard /> },
      { name: "Prototyping", color: "#0ea5e9", icon: <IconVectorBezier /> },
      { name: "Motion Design", color: "#ec4899", icon: <IconWaveSine /> },
      { name: "Micro-interactions", color: "#f59e0b", icon: <IconHandClick /> },
      { name: "Accessibility", color: "#10b981", icon: <IconAccessible /> },
    ],
  },
  {
    label: "Frontend",
    items: [
      { name: "React", color: "#149eca", icon: <IconBrandReact /> },
      { name: "Next.js", color: "currentColor", icon: <IconBrandNextjs /> },
      { name: "Astro", color: "#ff5d01", icon: <IconBrandAstro /> },
      { name: "TypeScript", color: "#3178c6", icon: <IconBrandTypescript /> },
      { name: "JavaScript", color: "#a58e00", icon: <IconBrandJavascript /> },
      { name: "HTML", color: "#e34f26", icon: <IconBrandHtml5 /> },
      { name: "CSS", color: "#2f6fff", icon: <IconBrandCss3 /> },
      { name: "Tailwind CSS", color: "#06b6d4", icon: <IconBrandTailwind /> },
      { name: "Vite", color: "#646cff", icon: <IconBrandVite /> },
      { name: "Framer Motion", color: "#0055ff", icon: <IconBrandFramerMotion /> },
      { name: "GSAP", color: "#88b800", icon: <IconBolt /> },
      { name: "Anime.js", color: "#ff4d4d", icon: <IconWaveSine /> },
    ],
  },
  {
    label: "UI Libraries",
    items: [
      {
        name: "Aceternity UI",
        color: "currentColor",
        icon: (
          <img
            src="/stack-icons/aceternity.png"
            alt=""
            className="h-full w-full rounded-[3px] object-contain"
          />
        ),
      },
      { name: "shadcn/ui", color: "currentColor", icon: <ShadcnIcon /> },
      { name: "Radix UI", color: "#6e56cf", icon: <RadixUiIcon /> },
      { name: "Mantine", color: "#339af0", icon: <MantineIcon /> },
      { name: "Chakra UI", color: "#319795", icon: <ChakraUiIcon /> },
      { name: "DaisyUI", color: "#22c55e", icon: <DaisyUiIcon /> },
    ],
  },
  {
    label: "Backend",
    items: [
      { name: "Node.js", color: "#5fa04e", icon: <IconBrandNodejs /> },
      { name: "Express", color: "currentColor", icon: <IconRoute /> },
      { name: "FastAPI", color: "#009688", icon: <IconBolt /> },
      { name: "Python", color: "#3776ab", icon: <IconBrandPython /> },
      { name: "REST APIs", color: "#0ea5e9", icon: <IconApi /> },
      { name: "Prisma", color: "#5a67d8", icon: <IconBrandPrisma /> },
      { name: "Zod", color: "#3068b7", icon: <IconShieldCheck /> },
    ],
  },
  {
    label: "Mobile",
    items: [
      { name: "Expo", color: "currentColor", icon: <IconDeviceMobile /> },
      { name: "React Native", color: "#149eca", icon: <IconBrandReactNative /> },
    ],
  },
  {
    label: "Data & Auth",
    items: [
      { name: "Supabase", color: "#3ecf8e", icon: <IconBrandSupabase /> },
      { name: "Neon", color: "#00b87a", icon: <NeonIcon /> },
      { name: "PostgreSQL", color: "#4169e1", icon: <IconDatabase /> },
      { name: "Redis", color: "#dc382d", icon: <IconDatabase /> },
      { name: "Clerk", color: "#6c47ff", icon: <IconLock /> },
      { name: "Better Auth", color: "currentColor", icon: <BetterAuthIcon /> },
      { name: "Firebase", color: "#e6a817", icon: <FirebaseIcon /> },
      { name: "MongoDB", color: "#47a248", icon: <IconBrandMongodb /> },
    ],
  },
  {
    label: "Cloud & DevOps",
    items: [
      { name: "Google Cloud", color: "#4285f4", icon: <IconBrandGoogle /> },
      { name: "Vercel", color: "currentColor", icon: <IconBrandVercel /> },
      { name: "Docker", color: "#2496ed", icon: <IconBrandDocker /> },
      { name: "GitHub", color: "#7d8590", icon: <IconBrandGithub /> },
    ],
  },
  {
    label: "Editors & Tools",
    items: [
      { name: "Cursor", color: "currentColor", icon: <CursorIcon /> },
      {
        name: "Qoder",
        color: "currentColor",
        icon: (
          <img
            src="/stack-icons/qoder.svg"
            alt=""
            className="h-full w-full rounded-[3px] object-contain"
          />
        ),
      },
      {
        name: "Antigravity",
        color: "currentColor",
        icon: (
          <img
            src="/stack-icons/antigravity.svg"
            alt=""
            className="h-full w-full object-contain"
          />
        ),
      },
    ],
  },
];

const seededRandom = (seed: number) => {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};

const round2 = (value: number) => Math.round(value * 100) / 100;

const RETURN_TRANSITION = {
  type: "spring" as const,
  visualDuration: 0.5,
  bounce: 0.4,
};

const LEAN_SPRING = { stiffness: 340, damping: 24, mass: 0.55 };

const Sticker = ({
  className,
  tilt = 0,
  lift = 0,
  children,
}: {
  className?: string;
  tilt?: number;
  lift?: number;
  children: React.ReactNode;
}) => {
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
      style={{ x, y, color: "#3f3f46", borderColor: "#52525b", marginTop: `${lift}px` }}
      drag
      dragMomentum={false}
      dragElastic={0.08}
      onDragStart={() => {
        setDragging(true);
        resetLean();
      }}
      onDragEnd={() => {
        setDragging(false);
        sendHome();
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
      whileDrag={{ scale: 1.14 }}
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
};

export const Stack = () => {
  return (
    <section id="stack" className="flex flex-col">
      <div className="hatch-strip stack-hatch shrink-0" aria-hidden="true" />
      <header className="work-header relative">
        <aside className="note-aside note-aside-right">
          <HandNote text="my toolbox" rotate={-4} />
        </aside>
        <h2 className="font-pixel text-3xl leading-none font-semibold">Stack</h2>
      </header>

      <motion.div
        className="stack-panel mt-4"
        variants={STAGGER_CONTAINER}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        {GROUPS.map((group, index) => (
          <motion.div
            key={group.label}
            variants={FADE_UP_VARIANT}
            className="stack-row"
          >
            <div className="stack-label">
              <Sticker
                className="stack-label-badge stack-num-sticker font-mono cursor-grab touch-none"
                tilt={round2((seededRandom(index * 5 + 1) - 0.5) * 4)}
                lift={round2((seededRandom(index * 5 + 3) - 0.5) * 2)}
              >
                <span className="stack-label-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </Sticker>
              <Sticker
                className="stack-label-badge stack-name-sticker cursor-grab touch-none"
                tilt={round2((seededRandom(index * 5 + 2) - 0.5) * 4)}
                lift={round2((seededRandom(index * 5 + 4) - 0.5) * 2)}
              >
                <span className="stack-label-text">{group.label}</span>
              </Sticker>
            </div>
            <div className="stack-items" style={{ gap: "0.65rem" }}>
              {group.items.map((item, itemIndex) => {
                const seed = index * 37 + itemIndex;
                return (
                  <Sticker
                    key={item.name}
                    className="stack-pill font-mono cursor-grab touch-none"
                    tilt={round2((seededRandom(seed) - 0.5) * 6.4)}
                    lift={round2((seededRandom(seed + 11) - 0.5) * 4)}
                  >
                    <span
                      className="stack-pill-icon"
                      style={{ color: item.color }}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <span>{item.name}</span>
                  </Sticker>
                );
              })}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
