import { Reveal } from "@/components/reveal"
import { cn } from "@/lib/utils"

type GalleryTile = {
  src: string
  alt: string
  caption: string
  layout: "tall" | "wide" | "standard"
}

const gallery: GalleryTile[] = [
  {
    src: "/culture/team-building.jpg",
    alt: "Bug Media team collaborating during a team building activity",
    caption: "Team Building 2026",
    layout: "tall",
  },
  {
    src: "/culture/office-day.jpg",
    alt: "Modern office workspace at Bug Media",
    caption: "Office Day",
    layout: "standard",
  },
  {
    src: "/culture/team-meeting.jpg",
    alt: "Team discussion in a meeting room",
    caption: "Strategy Session",
    layout: "standard",
  },
  {
    src: "/culture/company-party.jpg",
    alt: "Company celebration with the full team",
    caption: "Company Party",
    layout: "wide",
  },
  {
    src: "/culture/office-work.jpg",
    alt: "Developers working together at their desks",
    caption: "Office Work",
    layout: "standard",
  },
  {
    src: "/culture/celebration.jpg",
    alt: "Team celebrating a project milestone",
    caption: "Milestone Celebration",
    layout: "tall",
  },
  {
    src: "/culture/collaboration.jpg",
    alt: "Cross-functional team collaborating on a project",
    caption: "Team Collaboration",
    layout: "tall",
  },
  {
    src: "/culture/team-lunch.jpg",
    alt: "Team lunch and casual conversation",
    caption: "Team Lunch",
    layout: "standard",
  },
  {
    src: "/culture/company-event.jpg",
    alt: "Bug Media at a company event",
    caption: "Company Event",
    layout: "wide",
  },
]

function GalleryCard({ photo, delay }: { photo: GalleryTile; delay: number }) {
  return (
    <Reveal
      delay={delay}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border/60 bg-card/30",
        photo.layout === "tall" && "md:row-span-2",
        photo.layout === "wide" && "md:col-span-2",
      )}
    >
      <div className="relative h-full w-full overflow-hidden">
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />
        <div className="absolute inset-0 bg-primary/0 transition-colors duration-500 group-hover:bg-primary/10" />
        <figcaption className="absolute inset-x-0 bottom-0 translate-y-1 px-5 pb-5 pt-12 transition-transform duration-500 group-hover:translate-y-0">
          <span className="inline-flex rounded-full border border-white/10 bg-background/50 px-3 py-1 text-xs font-medium tracking-wide text-foreground backdrop-blur-sm">
            {photo.caption}
          </span>
        </figcaption>
      </div>
    </Reveal>
  )
}

export function CultureSection() {
  return (
    <section
      id="culture"
      className="relative overflow-hidden border-t border-border/60 bg-muted/20 py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-primary">
            Company Culture
          </span>
          <h2 className="mt-4 text-balance font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Life at Bug Media
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Behind every project is a strong team culture. At Bug Media, we
            value collaboration, creativity, and shared success.
          </p>
        </Reveal>

        <div className="mt-14 grid auto-rows-[240px] grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {gallery.map((photo, i) => (
            <GalleryCard key={photo.caption} photo={photo} delay={(i % 3) * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}
