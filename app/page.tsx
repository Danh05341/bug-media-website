import { AboutSection } from "@/components/about-section"
import { CaseStudiesSection } from "@/components/case-studies-section"
import { ContactSection } from "@/components/contact-section"
import { CultureSection } from "@/components/culture-section"
import { Hero } from "@/components/hero"
import { MediaSection } from "@/components/media-section"
import { ServicesSection } from "@/components/services-section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { SolutionsSection } from "@/components/solutions-section"
import { WhyUsSection } from "@/components/why-us-section"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <AboutSection />
        <ServicesSection />
        <SolutionsSection />
        <CaseStudiesSection />
        <WhyUsSection />
        <MediaSection />
        <CultureSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
