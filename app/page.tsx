import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import ConceptSection from '@/components/ConceptSection'
import VideosSection from '@/components/VideosSection'
import DemoSection from '@/components/DemoSection'
import PricingSection from '@/components/PricingSection'
import BeforeAfterSection from '@/components/BeforeAfterSection'
import FinalCTASection from '@/components/FinalCTASection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ConceptSection />
      <VideosSection />
      <DemoSection />
      <PricingSection />
      <BeforeAfterSection />
      <FinalCTASection />
      <Footer />
    </main>
  )
}
