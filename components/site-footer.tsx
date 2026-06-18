import { Logo } from "@/components/logo"

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Case Studies", href: "#work" },
  { label: "Culture", href: "#culture" },
  { label: "Contact", href: "#contact" },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Software development, websites, e-commerce systems, and digital
              marketing for modern businesses.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              contact@bugmedia.vn
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Company ID: 0402259210 &middot; Vietnam
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 border-t border-border/60 pt-6">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Bug Media. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
