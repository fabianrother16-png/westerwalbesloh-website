/**
 * Betriebliche Winterpause: Text und Daten für den Hinweis ganz oben auf der Website.
 *
 * Der Hinweis blendet sich ab `endsAt` im Browser von selbst aus, ohne neuen Upload. Für die nächste Pause Daten und
 * Texte anpassen; zum vollständigen Entfernen <WinterBreakBar /> in layout.tsx und <WinterBreak /> in page.tsx löschen.
 */
export const winterBreak = {
  period: "19.12.2026 – 03.01.2027",
  lastDay: "03.01.2027",
  /** Montag, 04.01.2027, 0:00 Uhr deutscher Zeit. */
  endsAt: "2027-01-04T00:00:00+01:00",
  emergencyDisplay: "0176 24808890",
  emergencyHref: "tel:+4917624808890",
  formHref: "/kontakt#formular",
};

/** Runs in <head> before the first paint, so the notice never flashes up after the break is over. */
export const winterBreakScript = `if(Date.now()>=${Date.parse(winterBreak.endsAt)})document.documentElement.dataset.winterBreak="over"`;
