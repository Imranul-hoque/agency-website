import CTA from '@/components/homepage/cta'
import FeatureWork from '@/components/homepage/feature-work'
import HeroSection from '@/components/homepage/hero-section'
import Process from '@/components/homepage/process'
import Services from '@/components/homepage/services'
import Testimonials from '@/components/homepage/testimonials'
import WhyChooseUs from '@/components/homepage/why-choose-us'

const Home = () => {
  return (
    <div>
      <HeroSection />
      <Services />
      <FeatureWork />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <CTA />
    </div>
  )
}

export default Home