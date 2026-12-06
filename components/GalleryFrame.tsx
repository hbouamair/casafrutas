"use client";

import { useRef } from "react";

function Chevron({ up }: { up?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        d={up ? "M6 14.5 12 8.5l6 6" : "M6 9.5 12 15.5l6-6"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GalleryFrame() {
  const view = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: number) => {
    view.current?.scrollBy({ top: direction * 140, behavior: "smooth" });
  };

  return (
    <div className="gallery-stage">
      <div className="gallery-stage__view" ref={view}>
        <img
          src="/images/gallery/gallery-mosaic.jpg"
          alt="CASA, RELAX and ELEFANT boxes of tomatoes, onions and oranges"
        />
      </div>
      <div className="gallery-stage__arrows">
        <button type="button" aria-label="Scroll gallery up" onClick={() => scrollBy(-1)}>
          <Chevron up />
        </button>
        <button type="button" aria-label="Scroll gallery down" onClick={() => scrollBy(1)}>
          <Chevron />
        </button>
      </div>
    </div>
  );
}
