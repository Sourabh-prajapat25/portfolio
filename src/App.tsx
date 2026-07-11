import { useState } from 'react'
import Loader from '@/components/ui/Loader'
import CustomCursor from '@/components/ui/CustomCursor'
import ScrollProgress from '@/components/ui/ScrollProgress'
import BackToTop from '@/components/ui/BackToTop'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Timeline from '@/components/sections/Timeline'
import Experience from '@/components/sections/Experience'
import FeaturedProjects from '@/components/sections/FeaturedProjects'
import AllProjects from '@/components/sections/AllProjects'
import Skills from '@/components/sections/Skills'
import TechStack from '@/components/sections/TechStack'
import Certifications from '@/components/sections/Certifications'
import Achievements from '@/components/sections/Achievements'
import GithubStats from '@/components/sections/GithubStats'
import Resume from '@/components/sections/Resume'
import FAQ from '@/components/sections/FAQ'
import Contact from '@/components/sections/Contact'
import { useLenis } from '@/hooks/useLenis'

export default function App() {
  const [loading, setLoading] = useState(true)
  useLenis()

  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Timeline />
        <Experience />
        <FeaturedProjects />
        <AllProjects />
        <Skills />
        <TechStack />
        <Certifications />
        <Achievements />
        <GithubStats />
        <Resume />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <div className="noise-overlay" />
    </>
  )
}
