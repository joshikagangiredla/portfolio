"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Slides the About photos left in an endless loop. The track holds the photos
// twice; once the first copy has fully slid out, the offset wraps back by exactly
// one copy's width, so the loop never jumps. Hovering with a mouse pauses it.
// Speeds are in pixels per second.
const SPEED_WIDE = 42;
const SPEED_PHONE = 60;

export default function PhotoStrip({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const paused = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let offset = 0;
    let last = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const dt = Math.min(now - last, 100) / 1000; // cap so a background tab doesn't leap ahead
      last = now;
      const copyWidth = track.scrollWidth / 2;
      if (!paused.current && copyWidth > 0) {
        const speed = window.innerWidth < 640 ? SPEED_PHONE : SPEED_WIDE;
        offset = (offset + speed * dt) % copyWidth;
        track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className="about__photos"
      role="region"
      aria-label="Photos of Joshika"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") paused.current = true;
      }}
      onPointerLeave={() => {
        paused.current = false;
      }}
    >
      <div ref={trackRef} className="about__track">
        {children}
      </div>
    </div>
  );
}
