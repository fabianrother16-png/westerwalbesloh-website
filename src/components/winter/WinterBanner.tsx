"use client";

import { useState } from "react";
import { IconSnowflake } from "@/components/icons/UiIcons";
import { winterBreak } from "@/data/winterBreak";

const COPIES = 10;

/** Home page only: slim ticker with the winter break dates and the emergency number. */
export function WinterBanner() {
  const [paused, setPaused] = useState(false);

  return (
    <aside
      aria-label="Winterpause"
      className="winter-banner flex items-center overflow-hidden bg-brand-primary-dark text-white"
    >
      <div className="min-w-0 flex-1 overflow-hidden">
        <div className="winter-track flex w-max" data-paused={paused}>
          {/* The first copy is the real one, the others only fill the endless loop. */}
          {Array.from({ length: COPIES }, (_, index) => (
            <p
              key={index}
              aria-hidden={index > 0}
              className="flex shrink-0 items-center gap-x-3 py-2 pr-12 text-sm whitespace-nowrap sm:text-base"
            >
              <IconSnowflake strokeWidth={1.2} className="h-5 w-5 shrink-0 text-brand-accent-soft" />
              <strong>Winterpause {winterBreak.period}</strong>
              <span className="text-white/85">Ab Montag, den 04.01.2027, sind wir wieder da.</span>
              <span>
                Notfallnummer:{" "}
                <a
                  href={winterBreak.emergencyHref}
                  tabIndex={index > 0 ? -1 : undefined}
                  className="inline-block py-1.5 font-bold underline underline-offset-4 focus-visible:outline-white"
                >
                  {winterBreak.emergencyDisplay}
                </a>
              </span>
            </p>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? "Laufband fortsetzen" : "Laufband anhalten"}
        className="winter-toggle flex h-11 w-11 shrink-0 items-center justify-center text-white/75 transition-colors hover:text-white focus-visible:-outline-offset-4 focus-visible:outline-white"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
          <path d={paused ? "M7 4.5v15l12-7.5z" : "M6.5 5h4v14h-4zM13.5 5h4v14h-4z"} />
        </svg>
      </button>
    </aside>
  );
}
