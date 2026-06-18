import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const stats = [
  { v: "150+", l: "Projects delivered" },
  { v: "6", l: "Service domains" },
  { v: "98%", l: "Client retention" },
  { v: "10+", l: "Years of expertise" },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Background visual */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/hero-bg.png"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-6 pt-28 pb-0 lg:px-8">
        <div className="flex min-h-[calc(92vh-8rem)] flex-col justify-center pb-16 lg:pb-20">
          <div className="max-w-3xl animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium tracking-wide text-muted-foreground backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Digital Technology &amp; Marketing Company
            </span>

            <h1 className="mt-6 text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Digital Technology &amp; Marketing Solutions for{" "}
              <span className="text-gradient">Modern Businesses</span>
            </h1>

            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              BUG MEDIA provides software development, website solutions, and
              digital marketing services to help businesses grow and transform
              digitally.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                className="group"
                render={<a href="#services" />}
              >
                Our Services
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button size="lg" variant="outline" render={<a href="#contact" />}>
                Contact Us
              </Button>
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-2 border-t border-border/60 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.l}
              className="px-4 py-8 text-center max-sm:[&:nth-child(even)]:border-l max-sm:[&:nth-child(even)]:border-border/60 sm:px-6 sm:py-10 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:border-border/60 lg:px-8 lg:py-12"
            >
              <dt className="font-heading text-2xl font-bold sm:text-3xl lg:text-4xl">
                {stat.v}
              </dt>
              <dd className="mt-1.5 text-sm text-muted-foreground sm:text-base">
                {stat.l}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
