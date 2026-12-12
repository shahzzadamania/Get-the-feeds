"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Hero visual: the silent 1:1 hero video in a rounded card (about 564 x 560 px).
 * - Autoplay, muted, looping, playsInline, preload metadata.
 * - The Figma sample photo is the poster and stays visible until the video is actually playing.
 * - prefers-reduced-motion: the video never plays; the poster is the static fallback.
 * - Pauses when scrolled off screen.
 * The scripted views ticker inside the video is captioned "Illustrative count"; it is not data.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduced || userPaused) {
      v.pause();
      setPlaying(false);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduced, userPaused]);

  return (
    <>
      <div className="relative aspect-square w-full overflow-clip rounded-xl lg:h-[560px]">
        <Image
          src="/landing/hero-sample-week.png"
          alt="A shawarma plate with hummus and rice, a sample café dish"
          fill
          priority
          sizes="564px"
          className="max-w-none object-cover pointer-events-none"
        />
        {!reduced && (
          <video
            ref={ref}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${playing ? "opacity-100" : "opacity-0"}`}
            src="/video/hero.mp4"
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            aria-label="Silent preview: four AI agents turn top videos into a week of content"
            onPlaying={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
        )}
      </div>
      {!reduced && (
        <button
          className="self-end rounded-full border border-line-strong bg-canvas px-4 py-2 text-sm text-fg"
          aria-label={userPaused ? "Play hero video" : "Pause hero video"}
          onClick={() => setUserPaused((v) => !v)}
        >
          {userPaused ? "Play" : "Pause"}
        </button>
      )}
    </>
  );
}
