import { Reveal } from "@/components/ui/Reveal";
import { DrawLine } from "@/components/ui/DrawLine";
import { company } from "@/data/company";

export function ProcessSteps() {
  return (
    <section className="grid-lines relative overflow-hidden bg-brand-ink py-20 text-white sm:py-28">
      <div className="mx-auto max-w-(--container-content) px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-brand-accent-soft">So arbeiten wir</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">In fünf Schritten zu Ihrer neuen Anlage</h2>
        </div>
        <div className="relative mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-5">
          {company.process.map((item, index) => (
            <Reveal key={item.step} delay={index * 80} className="h-full">
              <div className="relative flex h-full flex-col bg-brand-ink p-6 sm:p-7">
                <span className="font-mono text-xs tracking-[0.2em] text-brand-accent-soft">0{item.step}</span>
                <DrawLine className="mt-4 h-px w-full" />
                <h3 className="mt-6 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
