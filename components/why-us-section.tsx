import {
  BarChart3,
  Handshake,
  Layers,
  ShieldCheck,
  Users,
} from "lucide-react"
import { Reveal } from "@/components/reveal"

const reasons = [
  {
    icon: ShieldCheck,
    title: "Reliable execution",
    description: "We ship on scope and on schedule, with quality you can trust.",
  },
  {
    icon: Layers,
    title: "Full-stack capabilities",
    description:
      "Software, web, marketing, and media expertise under one roof.",
  },
  {
    icon: Users,
    title: "Experienced team",
    description: "Engineers, marketers, and creatives who have done it before.",
  },
  {
    icon: BarChart3,
    title: "Data-driven execution",
    description: "Every decision is measured against real performance data.",
  },
  {
    icon: Handshake,
    title: "Long-term partnership",
    description: "We invest in outcomes and reliable delivery for clients.",
  },
]

export function WhyUsSection() {
  return (
    <section className="relative overflow-hidden border-t border-border/60 py-24 lg:py-32">
      <div className="absolute -left-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <span className="text-sm font-medium uppercase tracking-widest text-primary">
            Why Choose Us
          </span>
          <h2 className="mt-4 text-balance font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            A partner you can build a business on
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={(i % 3) * 80}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-card/50 p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <reason.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-heading text-lg font-semibold">
                  {reason.title}
                </h3>
                <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                  {reason.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
