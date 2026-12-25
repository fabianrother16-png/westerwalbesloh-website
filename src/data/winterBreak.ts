/**
 * Betriebliche Winterpause: Daten für das Laufband und das Weihnachtsbild oben auf der Startseite.
 *
 * Beides blendet sich ab `endsAt` im Browser von selbst aus, ohne neuen Upload; danach erscheint wieder das normale
 * Titelbild. Für die nächste Pause Daten und Texte anpassen. Zum vollständigen Entfernen <WinterBanner /> in page.tsx,
 * das Bild .hero-winter in Hero.tsx, winterBreakScript in layout.tsx und den CSS-Block in globals.css löschen.
 */
export const winterBreak = {
  period: "19.12.2026 – 03.01.2027",
  /** Erster Arbeitstag nach der Pause. */
  backOn: "04.01.2027",
  /** Montag, 04.01.2027, 0:00 Uhr deutscher Zeit. */
  endsAt: "2027-01-04T00:00:00+01:00",
  emergencyDisplay: "0176 24808890",
  emergencyHref: "tel:+4917624808890",
};

/** Runs in <head> before the first paint, so the notice never flashes up after the break is over. */
export const winterBreakScript = `if(Date.now()>=${Date.parse(winterBreak.endsAt)})document.documentElement.dataset.winterBreak="over"`;
