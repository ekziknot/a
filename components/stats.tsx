import { Reveal } from "./reveal"

const STATS = [
  { value: "2.4M+", label: "Study sessions logged" },
  { value: "48%", label: "Average grade improvement" },
  { value: "12", label: "Tools in one workspace" },
  { value: "30s", label: "To turn a PDF into a quiz" },
]

export function Stats() {
  return (
    <section id="results" className="border-t border-border bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <p className="mb-12 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            The results
          </p>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80}>
              <div className="border-t-2 border-accent pt-4">
                <div className="text-hero text-[clamp(2.5rem,6vw,4.5rem)] text-foreground">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
