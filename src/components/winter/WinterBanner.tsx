"use client";

import { useRef, useState, type PointerEvent } from "react";
import { IconSnowflake } from "@/components/icons/UiIcons";
import { winterBreak } from "@/data/winterBreak";

const COPIES = 10;

/** Moves the running CSS animation by hand, so dragging and the ticker never fight each other. */
function shiftTicker(track: HTMLElement, pixels: number) {
  const animation = track.getAnimations()[0];
  const duration = Number(animation?.effect?.getComputedTiming().duration);
  if (!animation || !duration) return;
  const next = Number(animation.currentTime ?? 0) - (pixels / (track.scrollWidth / 2)) * duration;
  animation.currentTime = ((next % duration) + duration) % duration;
}

/** Home page only: slim ticker with the winter break dates and the emergency number. */
export function WinterBanner() {
  const [paused, setPaused] = useState(false);
  const drag = useRef({ x: 0, time: 0, speed: 0, moved: 0, active: false, frame: 0 });

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    cancelAnimationFrame(drag.current.frame);
    drag.current = { x: event.clientX, time: event.timeStamp, speed: 0, moved: 0, active: true, frame: 0 };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state.active) return;
    const distance = event.clientX - state.x;
    state.speed = distance / Math.max(event.timeStamp - state.time, 1);
    state.moved += Math.abs(distance);
    state.x = event.clientX;
    state.time = event.timeStamp;
    // Capture only once it is a real swipe, so a tap on the phone number stays a tap.
    if (state.moved > 6) event.currentTarget.setPointerCapture(event.pointerId);
    shiftTicker(event.currentTarget, distance);
  }

  function onPointerEnd(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state.active) return;
    state.active = false;
    const track = event.currentTarget;
    let last = performance.now();
    const glide = (now: number) => {
      const elapsed = now - last;
      last = now;
      shiftTicker(track, state.speed * elapsed);
      state.speed *= Math.exp(-elapsed / 325);
      if (Math.abs(state.speed) > 0.02) state.frame = requestAnimationFrame(glide);
    };
    state.frame = requestAnimationFrame(glide);
  }

  return (
    <aside
      aria-label="Winterpause"
      className="winter-banner flex items-center overflow-hidden bg-brand-primary-dark text-white"
    >
      <div className="min-w-0 flex-1 overflow-hidden">
        <div
          className="winter-track flex w-max touch-pan-y select-none"
          data-paused={paused}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onDragStart={(event) => event.preventDefault()}
          onClickCapture={(event) => {
            if (drag.current.moved > 6) event.preventDefault();
          }}
        >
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
