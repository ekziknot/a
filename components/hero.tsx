import Image from "next/image"
import { ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section id="top" className="relative min-h-svh w-full overflow-hidden">
      <Image
        src="/images/hero.png"
        alt="A student studying intently at a desk lit by a warm lamp at night"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* readability overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-svh max-w-7xl flex-col justify-end px-5 pb-14 pt-32 md:px-8 md:pb-20">
        <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          <span className="h-px w-8 bg-accent" />
          AI-powered study OS
        </p>

        <h1 className="text-hero text-[clamp(3.5rem,15vw,13rem)] uppercase">
          Study.
          <br />
          Focus.
          <br />
          <span className="text-accent">Win.</span>
        </h1>

        <div className="mt-8 flex flex-col gap-8 border-t border-border pt-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            CourseMate turns your PDFs into summaries, flashcards, and quizzes — then plans every
            session so you show up ready. One place for everything that matters.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#cta"
              className="rounded-sm bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5"
            >
              Start studying free
            </a>
            <a
              href="#focus"
              className="flex items-center gap-2 text-sm font-medium text-foreground/90 transition-colors hover:text-accent"
            >
              <ArrowDown className="h-4 w-4 animate-bounce" />
              Scroll to explore
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
