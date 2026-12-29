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
import { StickerArt, type StickerKind } from "./sticker-art";

const TILT: Record<StickerKind, number> = {
  cursor: -4,
  pencil: 2,
  type: -3,
  grid: 3,
  idea: 4,
  bolt: -5,
  toggle: -4,
  trophy: 3,
  preview: 3,
  thought: -3,
  box: -4,
  wrench: 4,
  layers: -3,
  globe: -3,
  sparkle: 4,
  compass: -4,
  notebook: -3,
  quill: 4,
};

const SIZE: Record<StickerKind, { width: number; height: number }> = {
  cursor: { width: 2.1, height: 1.65 },
  pencil: { width: 2.65, height: 1.9 },
  type: { width: 2.3, height: 1.65 },
  grid: { width: 2.05, height: 1.65 },
  idea: { width: 2.4, height: 1.65 },
  bolt: { width: 2.0, height: 1.65 },
  toggle: { width: 2.2, height: 1.65 },
  trophy: { width: 2.2, height: 1.65 },
  preview: { width: 2.0, height: 1.65 },
  thought: { width: 2.4, height: 1.65 },
  box: { width: 2.1, height: 1.75 },
  wrench: { width: 2.2, height: 1.75 },
  layers: { width: 2.2, height: 1.7 },
  globe: { width: 2.0, height: 1.75 },
  sparkle: { width: 2.0, height: 1.75 },
  compass: { width: 2.0, height: 1.75 },
  notebook: { width: 2.0, height: 1.75 },
  quill: { width: 2.1, height: 1.75 },
};

const RETURN_TRANSITION = {
  type: "spring" as const,
  visualDuration: 0.5,
  bounce: 0.4,
};

const LEAN_SPRING = { stiffness: 340, damping: 24, mass: 0.55 };

export const StickerWord = ({
  kind,
  delay = 0,
  children,
}: {
  kind: StickerKind;
  delay?: number;
  children: React.ReactNode;
}) => {
  const reduceMotion = useReducedMotion();
  const tilt = TILT[kind];
  const size = SIZE[kind];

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

  const handleDragStart = () => {
    setDragging(true);
    resetLean();
  };

  const handleDragEnd = () => {
    setDragging(false);
    sendHome();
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
    <span className="sticker-with">
      <motion.span
        className="sticker-body"
        style={{
          x,
          y,
          width: `${size.width}em`,
          height: `${size.height}em`,
        }}
        data-dragging={dragging}
        role="img"
        aria-label={`Draggable ${kind} sticker`}
        drag
        dragMomentum={false}
        dragElastic={0.08}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetLean}
        initial={
          reduceMotion
            ? false
            : { opacity: 0, scale: 1.5, rotate: tilt - 12, y: -6 }
        }
        animate={{ opacity: 1, scale: 1, rotate: tilt, y: 0 }}
        whileHover={{ scale: 1.08 }}
        whileDrag={{ scale: 1.14 }}
        transition={{
          type: "spring",
          visualDuration: 0.65,
          bounce: 0.55,
          delay: reduceMotion ? 0 : 0.45 + delay * 0.12,
        }}
      >
        <motion.span
          className="sticker-lean"
          style={{ x: leanX, y: leanY, rotate: leanRotate }}
        >
          <motion.span className="sticker-art" style={{ rotate: dragTilt }}>
            <StickerArt kind={kind} />
          </motion.span>
        </motion.span>
      </motion.span>
      <span className="sticker-word">{children}</span>
    </span>
  );
};
