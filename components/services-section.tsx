import {
  Code2,
  Megaphone,
  MonitorSmartphone,
  ShoppingCart,
  Video,
  Workflow,
} from "lucide-react"
import { Reveal } from "@/components/reveal"

const services = [
  {
    icon: MonitorSmartphone,
    title: "Website Development",
    description:
      "Fast, accessible, and conversion-focused websites engineered with modern frameworks and clean architecture.",
  },
  {
    icon: Code2,
    title: "Software Development",
    description:
      "Custom software and web applications tailored to your business processes, built to scale and integrate.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce System Development",
    description:
      "End-to-end commerce platforms and storefronts built to handle real volume, inventory, and payments.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing & Advertising",
    description:
      "Performance marketing, paid media, and analytics that turn spend into measurable, sustainable growth.",
  },
  {
    icon: Video,
    title: "Content & Media Production",
    description:
      "Marketing content, creative assets, and video advertising produced as part of full digital campaigns.",
  },
  {
    icon: Workflow,
    title: "IT & Business Automation",
    description:
      "Workflow automation and digital transformation solutions that connect tools and remove manual work.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="border-t border-border/60 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <span className="text-sm font-medium uppercase tracking-widest text-primary">
            Services
          </span>
          <h2 className="mt-4 text-balance font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Core offerings that move your business forward
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            A full stack of capabilities under one roof — engineered to work
            together, not in silos.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal as="article" key={service.title} delay={(i % 3) * 80}>
              <div className="group h-full rounded-2xl border border-border bg-card/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-heading text-xl font-semibold">
                  {service.title}
                </h3>
                <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
