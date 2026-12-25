import '../auth/AuthPage.css'


import HeroSection from '../../components/common/HeroSection'
import FeaturesSection from '../../components/common/FeaturesSection'
import HowItWorksSection from '../../components/common/HowItWorksSection'
import TestimonialsSection from '../../components/common/TestimonialsSection'
import CTASection from '../../components/common/CTASection'
import AboutSection from '../../components/common/AboutSection'
import DotNetwork from '../../components/common/DotNetwork'
import CursorEffect from '../../components/common/CursorEffect'



function Home() {
  return (
    <main className="tms-page relative isolate w-full overflow-x-clip">

      <DotNetwork />

      {/* Landing Page Sections */}
      <div className="relative z-10 w-full">

        <HeroSection />

        <FeaturesSection />

        <HowItWorksSection />

        <TestimonialsSection />

        <CTASection />

        <AboutSection />

      </div>

      {/* Existing Cursor Effect */}
      <CursorEffect />

    </main>
  )
}

export default Home
