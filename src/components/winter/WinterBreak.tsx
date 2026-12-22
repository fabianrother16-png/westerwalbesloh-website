import type { ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IconCalendar, IconMail, IconPhone, IconSnowflake } from "@/components/icons/UiIcons";
import { winterBreak } from "@/data/winterBreak";

// Fixed positions instead of random ones, so server and browser render the same flakes.
const flakes = Array.from({ length: 26 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  size: 3 + ((i * 5) % 4),
  duration: 11 + ((i * 7) % 9),
  delay: -((i * 13) % 20),
}));

function InfoItem({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-4 border-t border-white/20 pt-5">
      <span className="mt-0.5 shrink-0 text-brand-accent-soft">{icon}</span>
      <div>
        <h3 className="text-lg leading-snug font-bold">{title}</h3>
        <div className="mt-1 text-base leading-relaxed text-white/85">{children}</div>
      </div>
    </div>
  );
}

/** Home page: the company is on winter break, shown as a lowered roller shutter above the hero. */
export function WinterBreak() {
  return (
    <section
      aria-labelledby="winterpause"
      className="winter-break relative overflow-hidden bg-brand-primary-dark text-white"
    >
      <div aria-hidden="true" className="winter-shutter absolute inset-0" />
      <div aria-hidden="true" className="winter-snow pointer-events-none absolute inset-0">
        {flakes.map((flake, index) => (
          <span
            key={index}
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
            }}
          />
        ))}
      </div>
      <IconSnowflake
        strokeWidth={0.45}
        className="winter-flake pointer-events-none absolute -top-10 right-[max(-4rem,calc((100vw_-_var(--container-content))/2_-_2rem))] hidden h-96 w-96 text-white/25 lg:block"
      />

      <Container className="relative py-9 sm:py-14">
        <p className="text-base font-semibold text-brand-accent-soft sm:text-lg">
          Liebe Kundinnen und Kunden,
        </p>
        <h2
          id="winterpause"
          className="mt-1 text-5xl leading-none font-bold tracking-tight sm:text-7xl lg:text-8xl"
        >
          Winterpause
        </h2>
        <p className="mt-5 text-lg text-white/85 sm:mt-7">wir befinden uns vom</p>
        <p className="winter-date mt-2.5 text-[clamp(1.25rem,5.5vw,1.75rem)] font-bold whitespace-nowrap text-brand-primary-dark tabular-nums sm:text-4xl">
          <span>{winterBreak.period}</span>
        </p>
        <p className="mt-3 text-lg text-white/85">in unserer betrieblichen Winterpause.</p>

        <div className="mt-9 grid gap-6 sm:mt-11 lg:grid-cols-3 lg:gap-10">
          <InfoItem icon={<IconCalendar className="h-6 w-6" />} title="Ab Montag, den 04.01.2027,">
            <p>sind wir wieder wie gewohnt für Sie da.</p>
          </InfoItem>
          <InfoItem icon={<IconPhone className="h-6 w-6" />} title="Bei dringenden Notfällen">
            <p>erreichen Sie uns unter:</p>
            <a
              href={winterBreak.emergencyHref}
              className="mt-1 inline-block py-1 text-2xl font-bold whitespace-nowrap text-white underline decoration-white/40 decoration-2 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline-white"
            >
              {winterBreak.emergencyDisplay}
            </a>
          </InfoItem>
          <InfoItem icon={<IconMail className="h-6 w-6" />} title="Anfragen über die Website">
            <p>
              Anfragen können Sie uns jederzeit über unser Kontaktformular auf der Website zukommen lassen.
              Wir kümmern uns schnellstmöglich nach unserer Rückkehr darum.
            </p>
            <Button
              href={winterBreak.formHref}
              variant="secondary"
              className="mt-4 focus-visible:outline-white"
            >
              Zum Kontaktformular
            </Button>
          </InfoItem>
        </div>

        <p className="mt-9 text-lg leading-relaxed sm:mt-11">
          Wir wünschen Ihnen frohe Weihnachten und einen guten Rutsch ins neue Jahr!
          <span className="block font-bold">Ihr Team der Westerwalbesloh GmbH</span>
        </p>
      </Container>
    </section>
  );
}

/** All other pages: the same facts in short. Hidden by CSS wherever the large notice is on the page. */
export function WinterBreakBar() {
  return (
    <aside aria-label="Winterpause" className="winter-bar bg-brand-primary-dark text-white">
      <Container className="flex flex-col gap-x-8 gap-y-1 py-3.5 text-sm leading-relaxed lg:flex-row lg:items-center lg:justify-between">
        <p className="flex gap-2.5">
          <IconSnowflake strokeWidth={1.2} className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent-soft" />
          <span>
            <strong>Winterpause {winterBreak.period}.</strong> Ab Montag, den 04.01.2027, sind wir wieder da.
          </span>
        </p>
        <p className="flex flex-wrap items-baseline gap-x-5 pl-7.5 lg:pl-0">
          <span>
            <span className="hidden sm:inline">Dringender </span>Notfall:{" "}
            <a
              href={winterBreak.emergencyHref}
              className="inline-block py-1 font-bold whitespace-nowrap underline underline-offset-4 focus-visible:outline-white"
            >
              {winterBreak.emergencyDisplay}
            </a>
          </span>
          <Link
            href={winterBreak.formHref}
            className="inline-block py-1 font-bold underline underline-offset-4 focus-visible:outline-white"
          >
            Kontaktformular
          </Link>
        </p>
      </Container>
    </aside>
  );
}
