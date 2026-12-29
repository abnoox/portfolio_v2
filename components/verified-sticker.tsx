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

const SEAL =
  "M24 12a4.454 4.454 0 0 0-2.564-3.91 4.437 4.437 0 0 0-.948-4.578 4.436 4.436 0 0 0-4.577-.948A4.44 4.44 0 0 0 12 0a4.423 4.423 0 0 0-3.9 2.564 4.434 4.434 0 0 0-2.43-.178 4.425 4.425 0 0 0-2.158 1.126 4.42 4.42 0 0 0-1.12 2.156 4.42 4.42 0 0 0 .183 2.421A4.456 4.456 0 0 0 0 12a4.465 4.465 0 0 0 2.576 3.91 4.433 4.433 0 0 0 .936 4.577 4.459 4.459 0 0 0 4.577.95A4.454 4.454 0 0 0 12 24a4.439 4.439 0 0 0 3.91-2.563 4.26 4.26 0 0 0 5.526-5.526A4.453 4.453 0 0 0 24 12Z";

const CHECK = "M10.291 16.917l-4.38-4.378 1.652-1.663 2.646 2.646L15.83 7.4l1.72 1.591-7.259 7.926Z";

const RETURN_TRANSITION = {
  type: "spring" as const,
  visualDuration: 0.5,
  bounce: 0.4,
};

const LEAN_SPRING = { stiffness: 340, damping: 24, mass: 0.55 };

export const VerifiedSticker = () => {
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
      className="sticker-body"
      style={{ x, y, width: "1.15em", height: "1.15em" }}
      data-dragging={dragging}
      role="img"
      aria-label="Draggable verified sticker"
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
          : { opacity: 0, scale: 1.5, rotate: -12, y: -6 }
      }
      animate={{ opacity: 1, scale: 1, rotate: -4, y: 0 }}
      whileHover={{ scale: 1.08 }}
      whileDrag={{ scale: 1.14 }}
      transition={{
        type: "spring",
        visualDuration: 0.65,
        bounce: 0.55,
        delay: reduceMotion ? 0 : 0.6,
      }}
    >
      <motion.span
        className="sticker-lean"
        style={{ x: leanX, y: leanY, rotate: leanRotate }}
      >
        <motion.span className="sticker-art" style={{ rotate: dragTilt }}>
          <svg viewBox="0 0 24 24" overflow="visible" aria-hidden="true">
            <path
              d={SEAL}
              fill="#ffffff"
              stroke="#ffffff"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <path
              d={SEAL}
              fill="#2f6fff"
              stroke="#18181b"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            <path d={CHECK} fill="#ffffff" />
          </svg>
        </motion.span>
      </motion.span>
    </motion.span>
  );
};
