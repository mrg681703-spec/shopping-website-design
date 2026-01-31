import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { CollectionSection } from "@/components/collection-section"
import { StorySection } from "@/components/story-section"
import { StatsSection } from "@/components/stats-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <CollectionSection />
      <StorySection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  )
}
