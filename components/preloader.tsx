"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export const Preloader = () => {
  const [isSlidingUp, setIsSlidingUp] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setIsSlidingUp(true);
    }, 1300);

    const timer2 = setTimeout(() => {
      setIsDone(true);
    }, 2200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  if (isDone) return null;

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="signature-preloader"
          initial={{ y: "0%" }}
          animate={{ y: isSlidingUp ? "-100%" : "0%" }}
          exit={{ y: "-100%" }}
          transition={{
            duration: 0.65,
            ease: [0.83, 0, 0.17, 1],
          }}
          className={`font-notes fixed inset-0 z-[99999] flex flex-col items-center justify-center gap-3 p-6 bg-theme-bg text-foreground select-none will-change-transform transform-gpu border-b border-foreground/10 ${
            isSlidingUp ? "pointer-events-none" : ""
          }`}
        >
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="font-notes text-4xl md:text-5xl text-foreground tracking-wide"
          >
            Abdullah
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

