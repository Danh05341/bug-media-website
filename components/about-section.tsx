import {
  Code2,
  Megaphone,
  MonitorSmartphone,
  ShoppingCart,
  Video,
  Workflow,
} from "lucide-react"
import { Reveal } from "@/components/reveal"

const focus = [
  { icon: Code2, label: "Software development" },
  { icon: MonitorSmartphone, label: "Website & e-commerce systems" },
  { icon: Megaphone, label: "Digital marketing & advertising" },
  { icon: Video, label: "Media production for campaigns" },
  { icon: ShoppingCart, label: "E-commerce infrastructure" },
  { icon: Workflow, label: "Business digital transformation" },
]

export function AboutSection() {
  return (
    <section id="about" className="border-t border-border/60 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <span className="text-sm font-medium uppercase tracking-widest text-primary">
              About BUG MEDIA
            </span>
            <h2 className="mt-4 text-balance font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              A Vietnam-based digital technology &amp; services company
            </h2>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
                BUG MEDIA is a digital technology and services company
                specializing in software development, website development,
                digital marketing, and digital media services. We help
                organizations across industries build, market, and transform
                their operations for the digital era.
              </p>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
                Combining technical expertise with creative and commercial
                insight, we deliver reliable, scalable solutions that create
                measurable business growth — from the first line of code to
                long-term partnership.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <ul className="mt-10 grid gap-3 sm:grid-cols-2">
                {focus.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 rounded-xl border border-border bg-card/50 px-4 py-3.5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span className="text-sm font-medium">{label}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
