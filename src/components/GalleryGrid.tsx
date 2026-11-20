"use client";

import { useRef, useState } from "react";
import type { Photo } from "@/lib/gallery";

/** A grid of photos; tap one to see it large. Arrow keys step through. */
export default function GalleryGrid({ photos }: { photos: Photo[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const open = (n: number) => {
    setI(n);
    ref.current?.showModal();
  };
  const step = (d: number) => setI((n) => (n + d + photos.length) % photos.length);
  const p = photos[i];

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-4">
        {photos.map((ph, n) => (
          <li key={ph.src}>
            <button
              type="button"
              onClick={() => open(n)}
              className="group block w-full overflow-hidden bg-ink/5"
              aria-label={`See larger: ${ph.alt}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ph.src}
                alt={ph.alt}
                loading="lazy"
                className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={ref}
        aria-label="Photo"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto max-h-[100dvh] max-w-[100vw] bg-transparent p-0 backdrop:bg-ink/90"
      >
        {p ? (
          <figure className="flex flex-col items-center gap-3 p-3 sm:p-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt={p.alt} className="max-h-[78dvh] w-auto max-w-full object-contain" />
            <figcaption className="max-w-2xl text-center text-sm text-paper/85">{p.caption ?? p.alt}</figcaption>
            <div className="flex gap-2">
              {photos.length > 1 ? (
                <button type="button" onClick={() => step(-1)} className="btn btn-outline !py-2 text-paper">
                  ‹ Previous
                </button>
              ) : null}
              <button type="button" onClick={() => ref.current?.close()} className="btn btn-gold !py-2">
                Close
              </button>
              {photos.length > 1 ? (
                <button type="button" onClick={() => step(1)} className="btn btn-outline !py-2 text-paper">
                  Next ›
                </button>
              ) : null}
            </div>
          </figure>
        ) : null}
      </dialog>
    </>
  );
}
