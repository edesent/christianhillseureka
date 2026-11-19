"use client";

import { useEffect, useRef, useState } from "react";
import { PrayerForm } from "./Forms";

/**
 * The prayer request as a popup, mounted once in the root layout. Any
 * <PrayerButton> on the site opens it. It posts to /api/form like the page
 * version, so it emails everyone in FORM_TO (Pastor Jerry and Raylene).
 */
const EVENT = "open-prayer";

export function PrayerButton({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(EVENT))}>
      {children}
    </button>
  );
}

export default function PrayerPopup() {
  const ref = useRef<HTMLDialogElement>(null);
  // A new key each time it opens gives a fresh form after one was sent.
  const [opened, setOpened] = useState(0);

  useEffect(() => {
    const open = () => {
      setOpened((n) => n + 1);
      ref.current?.showModal();
    };
    window.addEventListener(EVENT, open);
    return () => window.removeEventListener(EVENT, open);
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="prayer-popup-title"
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
      className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto bg-paper p-0 text-ink shadow-2xl backdrop:bg-ink/75"
    >
      <div className="rule-gold border-gold p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow text-ember">Prayer request</p>
            <h2 id="prayer-popup-title" className="display mt-2 text-3xl">
              How can we pray for you?
            </h2>
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="eyebrow shrink-0 border border-ink/25 px-3 py-2 hover:border-ink"
            aria-label="Close"
          >
            Close
          </button>
        </div>
        <p className="mt-3 text-muted">
          It goes straight to Pastor Jerry and Raylene. It can be as short as a name.
        </p>
        <div className="mt-6">{opened ? <PrayerForm key={opened} /> : null}</div>
      </div>
    </dialog>
  );
}
