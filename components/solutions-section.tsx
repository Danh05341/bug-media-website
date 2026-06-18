import { Check } from "lucide-react"
import { Reveal } from "@/components/reveal"

const capabilities = [
  "E-commerce infrastructure development",
  "Marketing system optimization",
  "Business automation workflows",
  "Performance-driven digital campaigns",
]

export function SolutionsSection() {
  return (
    <section
      id="solutions"
      className="relative overflow-hidden border-t border-border/60 py-24 lg:py-32"
    >
      <div className="absolute -right-40 top-1/4 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="text-sm font-medium uppercase tracking-widest text-primary">
              Solutions & Expertise
            </span>
            <h2 className="mt-4 text-balance font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Technical capabilities that power business growth
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              We design and ship the systems behind high-performing digital
              operations — integrated, automated, and built to deliver
              measurable results.
            </p>

            <ul className="mt-9 space-y-4">
              {capabilities.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-base leading-relaxed text-foreground/90">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative rounded-2xl border border-border bg-card/60 p-2 shadow-2xl shadow-black/40">
              <img
                src="/ecommerce-dashboard.png"
                alt="E-commerce analytics dashboard showing sales and conversion metrics"
                className="w-full rounded-xl"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
