import { lazy, Suspense } from 'react'
import AnimatedBackground from '../components/AnimatedBackground'
import CursorGlow from '../components/CursorGlow'
import Navbar from '../components/Navbar'
import ScrollProgress from '../components/ScrollProgress'
import AboutSection from '../sections/AboutSection'
import CertificationsSection from '../sections/CertificationsSection'
import ContactSection from '../sections/ContactSection'
import HeroSection from '../sections/HeroSection'
import InternshipsSection from '../sections/InternshipsSection'
import ProjectsSection from '../sections/ProjectsSection'
import SkillsSection from '../sections/SkillsSection'
import StatsSection from '../sections/StatsSection'

const ThreeSceneBackground = lazy(() => import('../components/ThreeSceneBackground'))

function HomePage() {
  return (
    <div className="relative">
      <ScrollProgress />
      <CursorGlow />
      <Suspense fallback={null}>
        <ThreeSceneBackground />
      </Suspense>
      <AnimatedBackground />
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <StatsSection />
        <SkillsSection />
        <ProjectsSection />
        <InternshipsSection />
        <CertificationsSection />
        <ContactSection />
      </main>
    </div>
  )
}

export default HomePage
