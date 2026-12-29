"use client";

import React, { useEffect, useRef, useState } from "react";

export const HeroBanner = () => {
  const [activeVideo, setActiveVideo] = useState<"a" | "b">("a");
  const videoARef = useRef<HTMLVideoElement>(null);
  const videoBRef = useRef<HTMLVideoElement>(null);
  const activeVideoRef = useRef<"a" | "b">("a");

  useEffect(() => {
    activeVideoRef.current = activeVideo;
  }, [activeVideo]);

  useEffect(() => {
    const a = videoARef.current;
    const b = videoBRef.current;
    if (!a || !b) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      a.pause();
      b.pause();
      return;
    }

    let resumeTimer: number | null = null;
    let swapTimer: number | null = null;
    let switching = false;

    const current = () => (activeVideoRef.current === "a" ? a : b);
    const nextVideo = () => (activeVideoRef.current === "a" ? b : a);

    const ensurePlaying = () => {
      const video = current();
      if (document.hidden || !video.paused) return;
      const playback = video.play();
      if (playback) playback.catch(() => {});
    };
    const scheduleResume = () => {
      if (resumeTimer) window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(ensurePlaying, 40);
    };

    const startBoth = () => {
      try {
        a.currentTime = 0;
        b.currentTime = 0;
      } catch {}
      b.pause();
      const playback = a.play();
      if (playback) playback.catch(() => {});
    };

    const swapVideos = () => {
      if (switching) return;
      switching = true;
      const from = current();
      const to = nextVideo();
      try {
        to.currentTime = 0;
      } catch {}
      const playback = to.play();
      if (playback) playback.catch(() => {});
      const next: "a" | "b" = activeVideoRef.current === "a" ? "b" : "a";
      activeVideoRef.current = next;
      setActiveVideo(next);
      if (swapTimer) window.clearTimeout(swapTimer);
      swapTimer = window.setTimeout(() => {
        try {
          from.pause();
          from.currentTime = 0;
        } catch {}
        switching = false;
      }, 320);
    };

    const tick = () => {
      if (switching) return;
      const video = current();
      if (video.paused || !video.duration) return;
      if (video.currentTime >= video.duration - 0.45) {
        swapVideos();
      }
    };

    const onVisibilityChange = () => {
      if (!document.hidden) scheduleResume();
    };
    const onPause = () => {
      if (!document.hidden) scheduleResume();
    };

    startBoth();
    const interval = window.setInterval(tick, 80);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("focus", scheduleResume);
    window.addEventListener("pageshow", scheduleResume);
    [a, b].forEach((video) => {
      video.addEventListener("pause", onPause);
      video.addEventListener("canplay", scheduleResume);
      video.addEventListener("stalled", scheduleResume);
      video.addEventListener("waiting", scheduleResume);
    });

    return () => {
      window.clearInterval(interval);
      if (resumeTimer) window.clearTimeout(resumeTimer);
      if (swapTimer) window.clearTimeout(swapTimer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("focus", scheduleResume);
      window.removeEventListener("pageshow", scheduleResume);
      [a, b].forEach((video) => {
        video.removeEventListener("pause", onPause);
        video.removeEventListener("canplay", scheduleResume);
        video.removeEventListener("stalled", scheduleResume);
        video.removeEventListener("waiting", scheduleResume);
      });
    };
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty("--px", px.toFixed(3));
    event.currentTarget.style.setProperty("--py", py.toFixed(3));
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--px", "0");
    event.currentTarget.style.setProperty("--py", "0");
  };

  return (
    <div className="hero-wrap">
      <div
        className="hero-frame"
        role="img"
        aria-label="A red train passing through pink cherry blossoms"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="hero-media">
          <video
            ref={videoARef}
            className="hero-video"
            aria-hidden="true"
            src="/hero/train.mp4"
            poster="/hero/poster.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            style={{ opacity: activeVideo === "a" ? 1 : 0 }}
          />
          <video
            ref={videoBRef}
            className="hero-video"
            aria-hidden="true"
            src="/hero/train.mp4"
            poster="/hero/poster.webp"
            muted
            loop
            playsInline
            preload="auto"
            style={{ opacity: activeVideo === "b" ? 1 : 0 }}
          />
        </div>
      </div>
    </div>
  );
};
