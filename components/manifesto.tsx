import { Reveal } from "./reveal"

export function Manifesto() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-40">
      <Reveal>
        <p className="mb-10 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          The message
        </p>
      </Reveal>
      <Reveal delay={80}>
        <p className="text-hero max-w-5xl text-balance text-[clamp(1.9rem,6vw,4.5rem)] leading-[1.02]">
          It doesn&apos;t matter where you start. It&apos;s how you{" "}
          <span className="text-accent">progress</span> from there — one focused session at a time.
        </p>
      </Reveal>
      <Reveal delay={160}>
        <p className="mt-10 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          CourseMate was built for students who refuse to wing it. Drop in your course material and
          it becomes a system: understood, scheduled, rehearsed, and reviewed. No more scattered
          notes, no more all-nighters, no more guessing what to study next.
        </p>
      </Reveal>
    </section>
  )
}
