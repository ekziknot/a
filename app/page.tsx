import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Marquee } from "@/components/marquee"
import { Manifesto } from "@/components/manifesto"
import { FeatureSplit } from "@/components/feature-split"
import { Toolkit } from "@/components/toolkit"
import { Stats } from "@/components/stats"
import { CTA } from "@/components/cta"
import { SiteFooter } from "@/components/site-footer"

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <Hero />
      <Marquee />
      <Manifesto />

      <FeatureSplit
        id="focus"
        index="01 / Learn"
        eyebrow="In focus"
        titleTop="In"
        titleBottom="Focus"
        lead="Drop in your course PDFs and CourseMate does the heavy lifting — reading, summarizing, and turning them into active recall tools you can actually use."
        image="/images/in-focus.png"
        imageAlt="Hands highlighting and annotating a document on a tablet"
        items={[
          {
            title: "AI Summaries",
            description: "Condense entire chapters into the points that matter most.",
          },
          {
            title: "Flashcards & Quizzes",
            description: "Auto-built decks and questions straight from your material.",
          },
          {
            title: "AI Tutor Chat",
            description: "Ask questions and get answers grounded in your own files.",
          },
          {
            title: "Highlights & Notes",
            description: "Annotate on the page and keep every insight in one place.",
          },
        ]}
      />

      <FeatureSplit
        id="control"
        index="02 / Plan"
        eyebrow="In control"
        titleTop="In"
        titleBottom="Control"
        lead="Knowing the material is half the battle. CourseMate keeps your schedule, deadlines, and focus locked in so nothing slips through the cracks."
        image="/images/in-control.png"
        imageAlt="An organized weekly planner and pomodoro timer on a desk"
        reverse
        items={[
          {
            title: "Smart Planner",
            description: "Map assignments and study blocks across your whole term.",
          },
          {
            title: "Pomodoro Timer",
            description: "Structured focus sprints that keep every session honest.",
          },
          {
            title: "Deadline Alerts",
            description: "Timely nudges so a due date never sneaks up on you.",
          },
          {
            title: "Progress Analytics",
            description: "See streaks, sessions, and mastery build over time.",
          },
        ]}
      />

      <Toolkit />
      <Stats />
      <CTA />
      <SiteFooter />
    </main>
  )
}
