import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"

const projects = [
  {
    name: "Corporate Web Platform",
    industry: "Manufacturing",
    description:
      "Designed and built a multilingual corporate website with a custom content management system.",
    metric: "+200% organic traffic",
  },
  {
    name: "Retail Commerce System",
    industry: "Retail & FMCG",
    description:
      "Developed an e-commerce platform with inventory, payments, and order management integration.",
    metric: "+3x conversion rate",
  },
  {
    name: "Performance Ad Campaign",
    industry: "Consumer Services",
    description:
      "Data-driven paid media strategy with automated reporting and continuous creative testing.",
    metric: "+4.5x return on ad spend",
  },
  {
    name: "Business Management Software",
    industry: "Logistics",
    description:
      "Built a custom web application to digitize operations and centralize internal workflows.",
    metric: "-65% manual ops time",
  },
  {
    name: "Brand Marketing & Media",
    industry: "Food & Beverage",
    description:
      "Produced video advertising and creative content as part of an integrated marketing campaign.",
    metric: "+180% engagement",
  },
  {
    name: "Process Automation Suite",
    industry: "Professional Services",
    description:
      "Implemented automation workflows connecting CRM, marketing, and reporting systems.",
    metric: "+5x team productivity",
  },
]

export function CaseStudiesSection() {
  return (
    <section id="work" className="border-t border-border/60 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <span className="text-sm font-medium uppercase tracking-widest text-primary">
            Case Studies
          </span>
          <h2 className="mt-4 text-balance font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Results we&apos;ve delivered for real businesses
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            A selection of projects across software, web, marketing, and
            automation.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal as="article" key={project.name} delay={(i % 3) * 80}>
              <div className="group flex h-full flex-col rounded-2xl border border-border bg-card/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-card">
                <div className="flex items-start justify-between gap-3">
                  <span className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
                    {project.industry}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
                <h3 className="mt-5 font-heading text-xl font-semibold">
                  {project.name}
                </h3>
                <p className="mt-3 flex-1 text-pretty leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <p className="mt-6 font-heading text-2xl font-bold text-primary">
                  {project.metric}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
