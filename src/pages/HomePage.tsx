import { AboutSection } from '../components/landing/AboutSection'
import { HeroSection } from '../components/landing/HeroSection'
import { TestimonialsCarousel } from '../components/landing/TestimonialsCarousel'

export function HomePage() {
  return (
    <main className="space-y-20 py-24 sm:py-28 lg:py-32">
      <HeroSection />
      <AboutSection />
      <TestimonialsCarousel />
    </main>
  )
}
