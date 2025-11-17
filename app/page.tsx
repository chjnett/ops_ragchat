import { HeroSection } from '@/components/hero-section'
import { ServicesSection } from '@/components/services-section'
import { FeaturesSection } from '@/components/features-section'
import { StatsSection } from '@/components/stats-section'
import { CTASection } from '@/components/cta-section'
import { Navigation } from '@/components/navigation'
import { PartnersSection } from '@/components/partners-section'
import { Chatbot } from '@/components/chatbot'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <PartnersSection />
      <FeaturesSection />
      <StatsSection />
      <CTASection />
      <Chatbot />
    </main>
  )
}
