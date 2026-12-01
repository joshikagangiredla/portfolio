"use client";

import { useState } from "react";
import type { Figure } from "@/lib/content";
import Picture from "./Picture";

// A small slideshow: one image at a time, with previous/next buttons and dots.
// Used when a figure in the Markdown is preceded by <!-- figure: slideshow -->.
export default function Slideshow({ figure }: { figure: Figure }) {
  const [index, setIndex] = useState(0);
  const count = figure.images.length;
  const go = (i: number) => setIndex((i + count) % count);

  return (
    <figure className="figure slideshow" aria-roledescription="slideshow" aria-label={figure.caption}>
      <div
        className="slideshow__frame"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(index - 1);
          if (e.key === "ArrowRight") go(index + 1);
        }}
      >
        {figure.images.map((image, i) => (
          <div
            key={image.src}
            className={`slideshow__slide${i === index ? " is-active" : ""}`}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={i !== index}
          >
            <Picture image={image} fill sizes="(min-width: 1440px) 853px, (min-width: 1024px) 62vw, 100vw" />
          </div>
        ))}
        <button type="button" className="slideshow__arrow slideshow__arrow--prev" onClick={() => go(index - 1)} aria-label="Previous screenshot">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><polyline points="10,3 5,8 10,13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <button type="button" className="slideshow__arrow slideshow__arrow--next" onClick={() => go(index + 1)} aria-label="Next screenshot">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><polyline points="6,3 11,8 6,13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
      <div className="slideshow__dots">
        {figure.images.map((image, i) => (
          <button
            key={image.src}
            type="button"
            className={`slideshow__dot${i === index ? " is-active" : ""}`}
            onClick={() => go(i)}
            aria-label={`Show screenshot ${i + 1} of ${count}`}
            aria-current={i === index}
          />
        ))}
      </div>
      {figure.caption && <figcaption>{figure.caption}</figcaption>}
    </figure>
  );
}
