const COLUMNS = [
  {
    title: "Product",
    links: ["Focus tools", "Control tools", "Toolkit", "Pricing", "Changelog"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Students", "Blog", "Contact"],
  },
  {
    title: "Resources",
    links: ["Help center", "Study guides", "API docs", "Community", "Status"],
  },
]

const SOCIALS = ["Instagram", "TikTok", "YouTube", "X"]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <a href="#top" className="flex items-center gap-2" aria-label="CourseMate home">
              <span className="grid h-8 w-8 place-items-center rounded-sm bg-accent font-display text-lg font-black text-accent-foreground">
                C
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight">CourseMate</span>
            </a>
            <p className="mt-4 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
              The AI-powered study planner and organizer for students who play to win.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s}
                  href="#"
                  className="rounded-sm border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-foreground/80 transition-colors hover:text-accent"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <p>&copy; {new Date().getFullYear()} CourseMate. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-accent">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-accent">
              Terms
            </a>
            <a href="#" className="transition-colors hover:text-accent">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
