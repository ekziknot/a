import { ArrowRight } from "lucide-react"
import { Reveal } from "./reveal"

export function CTA() {
  return (
    <section id="cta" className="relative overflow-hidden border-t border-border py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 text-center md:px-8">
        <Reveal>
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Ready when you are
          </p>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="text-hero mx-auto max-w-4xl text-balance text-[clamp(3rem,11vw,9rem)] uppercase">
            Always bring
            <br />
            <span className="text-accent">the fight.</span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mx-auto mt-8 max-w-xl text-pretty leading-relaxed text-muted-foreground md:text-lg">
            Start free today. Bring your first PDF and watch it become a study system in seconds.
          </p>
        </Reveal>
        <Reveal delay={180}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#top"
              className="group inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-4 text-sm font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5"
            >
              Get started free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#toolkit"
              className="inline-flex items-center gap-2 rounded-sm border border-border px-7 py-4 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Explore the toolkit
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
