import { Reveal } from "@/components/reveal"

const features = [
  {
    title: "Marketing content creation",
    description:
      "Copy, graphics, and digital assets crafted to support every campaign.",
  },
  {
    title: "Video advertising production",
    description:
      "Promotional and ad video produced as an integrated part of campaigns.",
  },
  {
    title: "Creative digital assets",
    description:
      "Cohesive visuals and brand-ready creative across all channels.",
  },
]

export function MediaSection() {
  return (
    <section className="border-t border-border/60 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal delay={120} className="order-last lg:order-first">
            <div className="relative rounded-2xl border border-border bg-card/60 p-2 shadow-2xl shadow-black/40">
              <img
                src="/media-production.png"
                alt="Digital content and video production workspace with editing timeline and creative assets"
                className="w-full rounded-xl"
              />
            </div>
          </Reveal>

          <Reveal>
            <span className="text-sm font-medium uppercase tracking-widest text-primary">
              Media & Content
            </span>
            <h2 className="mt-4 text-balance font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Creative production built into your marketing
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Beyond technology, BUG MEDIA supports brands with the creative
              content that powers effective campaigns — from marketing content
              to video advertising. This is delivered as part of our marketing
              services, not as a standalone agency offering.
            </p>

            <div className="mt-9 space-y-5">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="border-l-2 border-primary/40 pl-5"
                >
                  <h3 className="font-heading text-lg font-semibold">
                    {feature.title}
                  </h3>
                  <p className="mt-1 leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
