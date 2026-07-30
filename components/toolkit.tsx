import {
  FileText,
  Sparkles,
  Layers,
  ListChecks,
  CalendarClock,
  Timer,
  Highlighter,
  StickyNote,
  Bell,
  Bookmark,
  TrendingUp,
  BotMessageSquare,
} from "lucide-react"
import { Reveal } from "./reveal"

const TOOLS = [
  { icon: FileText, name: "PDF Library", desc: "Upload, organize, and open every document in folders." },
  { icon: Sparkles, name: "AI Summaries", desc: "Distill dense chapters into clear key takeaways." },
  { icon: Layers, name: "Flashcards", desc: "Auto-generated decks with spaced repetition." },
  { icon: ListChecks, name: "Smart Quizzes", desc: "Test yourself with questions built from your notes." },
  { icon: BotMessageSquare, name: "AI Tutor Chat", desc: "Ask anything and get answers grounded in your files." },
  { icon: Highlighter, name: "Highlights", desc: "Mark and annotate straight on the page." },
  { icon: StickyNote, name: "Sticky Notes", desc: "Pin thoughts and reminders where they belong." },
  { icon: CalendarClock, name: "Planner", desc: "Map assignments, deadlines, and study blocks." },
  { icon: Timer, name: "Pomodoro", desc: "Focus timers that keep your sessions honest." },
  { icon: Bell, name: "Deadline Alerts", desc: "Never miss a due date with smart notifications." },
  { icon: Bookmark, name: "Bookmarks", desc: "Jump back to exactly where you left off." },
  { icon: TrendingUp, name: "Progress", desc: "Track streaks, sessions, and mastery over time." },
]

export function Toolkit() {
  return (
    <section id="toolkit" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                The toolkit
              </p>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="text-hero text-[clamp(2.5rem,7vw,5rem)] uppercase">
                Everything,
                <br />
                <span className="text-accent">one workspace</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
              Twelve tools that used to live in twelve tabs. Now they work together — powered by AI
              and built around how you actually study.
            </p>
          </Reveal>
        </div>

        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3 lg:grid-cols-4">
          {TOOLS.map((tool, i) => {
            const Icon = tool.icon
            return (
              <li key={tool.name} className="group bg-background p-6 transition-colors hover:bg-surface">
                <Reveal delay={(i % 4) * 60}>
                  <Icon className="h-7 w-7 text-accent" strokeWidth={1.75} aria-hidden />
                  <h3 className="mt-5 font-display text-lg font-bold">{tool.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tool.desc}</p>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
