"use client";

import { useEffect, useRef } from "react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { IconCheck } from "@/components/icons/UiIcons";
import { winterBreak } from "@/data/winterBreak";

/** Replaces the contact form after sending. During the winter break it also serves as the absence notice. */
export function ContactSuccess({ onReset }: { onReset: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  // The form is much taller than this message: bring it into view and let screen readers announce it.
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "start" });
  }, []);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="swap-in scroll-mt-28 self-start overflow-hidden rounded-3xl border border-brand-border bg-white text-center outline-none"
    >
      <div className="px-6 pt-10 pb-9 sm:px-12 sm:pt-12">
        <Logo className="mx-auto h-28 w-auto sm:h-32" />
        <h3 className="mt-8 text-3xl font-bold tracking-tight text-balance text-brand-ink sm:text-4xl">
          Vielen Dank für Ihre Anfrage!
        </h3>
        <p className="mt-4 flex items-start justify-center gap-2.5 text-lg text-brand-ink-soft">
          <IconCheck className="mt-0.5 h-6 w-6 shrink-0 text-brand-success" />
          Ihre Nachricht ist angekommen.
        </p>
        <p className="winter-off mt-2 text-lg text-brand-ink-soft">Wir melden uns zeitnah bei Ihnen zurück.</p>
      </div>

      <div className="winter-on bg-brand-primary-dark px-6 py-9 text-white sm:px-12">
        <p className="text-lg">Wir sind gerade in der Winterpause:</p>
        <p className="mt-2 text-2xl font-bold tracking-tight whitespace-nowrap tabular-nums sm:text-4xl">
          {winterBreak.period}
        </p>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-white/85">
          Ab Montag, den 04.01.2027, sind wir wieder für Sie da und kümmern uns schnellstmöglich um Ihre
          Anfrage.
        </p>
        <p className="mt-5 text-base text-white/85">
          Bei dringenden Notfällen:{" "}
          <a
            href={winterBreak.emergencyHref}
            className="inline-block py-1 font-bold whitespace-nowrap text-white underline underline-offset-4 focus-visible:outline-white"
          >
            {winterBreak.emergencyDisplay}
          </a>
        </p>
      </div>

      <div className="px-6 py-7">
        <Button onClick={onReset} variant="secondary">
          Weitere Anfrage senden
        </Button>
      </div>
    </div>
  );
}
