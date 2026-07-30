const ITEMS = [
  "AI SUMMARIES",
  "FLASHCARDS",
  "SMART QUIZZES",
  "PDF LIBRARY",
  "POMODORO",
  "DEADLINE TRACKER",
  "STUDY SESSIONS",
  "PROGRESS ANALYTICS",
]

export function Marquee() {
  const loop = [...ITEMS, ...ITEMS]
  return (
    <div className="border-y border-border bg-accent py-4 text-accent-foreground">
      <div className="marquee-track">
        {loop.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="px-6 font-display text-sm font-extrabold uppercase tracking-widest md:text-base">
              {item}
            </span>
            <span aria-hidden className="text-lg">
              &#9733;
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
