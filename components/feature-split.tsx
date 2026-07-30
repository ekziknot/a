import Image from "next/image"
import { Reveal } from "./reveal"

interface FeatureItem {
  title: string
  description: string
}

interface FeatureSplitProps {
  id: string
  index: string
  eyebrow: string
  titleTop: string
  titleBottom: string
  lead: string
  image: string
  imageAlt: string
  items: FeatureItem[]
  reverse?: boolean
}

export function FeatureSplit({
  id,
  index,
  eyebrow,
  titleTop,
  titleBottom,
  lead,
  image,
  imageAlt,
  items,
  reverse = false,
}: FeatureSplitProps) {
  return (
    <section id={id} className="border-t border-border">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2">
        {/* Image side */}
        <div className={`relative min-h-[52vh] lg:min-h-[80vh] ${reverse ? "lg:order-2" : ""}`}>
          <Image
            src={image || "/placeholder.svg"}
            alt={imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
          <span className="absolute left-5 top-5 font-display text-sm font-extrabold text-accent md:left-8 md:top-8">
            {index}
          </span>
        </div>

        {/* Text side */}
        <div
          className={`flex flex-col justify-center px-5 py-16 md:px-8 md:py-20 ${
            reverse ? "lg:order-1" : ""
          }`}
        >
          <Reveal>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              {eyebrow}
            </p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="text-hero text-[clamp(2.75rem,8vw,6rem)] uppercase">
              {titleTop}
              <br />
              <span className="text-muted-foreground">{titleBottom}</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-md text-pretty leading-relaxed text-muted-foreground">
              {lead}
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2">
            {items.map((item, i) => (
              <li key={item.title} className="bg-background p-5">
                <Reveal delay={160 + i * 60}>
                  <h3 className="font-display text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
