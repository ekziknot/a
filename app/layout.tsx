import type { Metadata, Viewport } from "next"
import { Inter, Archivo } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
})

export const metadata: Metadata = {
  title: "CourseMate — Study. Focus. Win.",
  description:
    "CourseMate is the AI-powered study planner and organizer. Turn PDFs into summaries, flashcards, and quizzes — then plan every session, beat every deadline, and track your progress.",
  keywords: [
    "study planner",
    "AI study assistant",
    "flashcards",
    "quiz generator",
    "PDF summaries",
    "pomodoro",
    "student productivity",
  ],
  openGraph: {
    title: "CourseMate — Study. Focus. Win.",
    description:
      "The AI-powered study planner and organizer built for students who play to win.",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`bg-background ${inter.variable} ${archivo.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
