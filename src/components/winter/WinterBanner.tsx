import { IconPhone, IconSnowflake } from "@/components/icons/UiIcons";
import { winterBreak } from "@/data/winterBreak";

/**
 * Home page only: the winter break notice, drawn as a roller shutter that comes down once on page load.
 * The slats and the movement live in globals.css (.winter-shutter).
 */
export function WinterBanner() {
  return (
    <aside aria-label="Winterpause" className="winter-banner relative overflow-hidden bg-brand-primary-dark text-white">
      <div aria-hidden="true" className="winter-shutter absolute inset-0" />
      <div className="winter-text relative mx-auto flex max-w-(--container-content) flex-col gap-4 px-5 pt-5 pb-7 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-8 sm:pt-5 sm:pb-8">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-brand-primary sm:h-14 sm:w-14">
            <IconSnowflake strokeWidth={1.4} className="h-7 w-7 sm:h-8 sm:w-8" />
          </span>
          <div>
            <p className="text-[1.0625rem] leading-snug font-bold sm:text-xl">Rollladen unten: Winterpause</p>
            <p className="mt-0.5 text-base leading-snug text-white/90">
              <span className="block sm:inline">{winterBreak.period}.</span> Ab <span className="hidden sm:inline">Montag, </span>
              {winterBreak.backOn} sind wir wieder da.
            </p>
          </div>
        </div>
        <a
          href={winterBreak.emergencyHref}
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2.5 rounded-full bg-white px-6 text-base font-semibold whitespace-nowrap text-brand-primary-dark transition-colors hover:bg-brand-accent-soft focus-visible:outline-white"
        >
          <IconPhone className="h-5 w-5" />
          Notfall: {winterBreak.emergencyDisplay}
        </a>
      </div>
    </aside>
  );
}
