import { useState } from 'react'
import Navbar from '../components/Navbar'
import SiteBackground from '../components/SiteBackground'
import ScrollProgress from '../components/ScrollProgress'
import CursorGlow from '../components/CursorGlow'
import LoadingScreen from '../components/LoadingScreen'
import Hero from '../components/Hero'
import SecOpsTerminal from '../components/SecOpsTerminal'
import Projects from '../components/Projects'
import Experience from '../components/Experience'
import Skills from '../components/Skills'
import BeforeAfter from '../components/BeforeAfter'
import About from '../components/About'
import Credentials from '../components/Credentials'
import Contact from '../components/Contact'
import { GsapReveal } from '../components/GsapReveal'

function Home() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      <div
        className="relative"
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Dynamic Canvas Background & Mouse Glow */}
        <SiteBackground />
        <CursorGlow />
        <ScrollProgress />

        {/* Global Navigation with Theme Switcher */}
        <Navbar />

        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Interactive SOC Command Terminal */}
        <GsapReveal variant="fade" as="div" delay={0.1} once>
          <SecOpsTerminal />
        </GsapReveal>

        {/* 3. Featured Architectures & Deployments */}
        <GsapReveal variant="slideUp" as="div" delay={0.1} once>
          <Projects />
        </GsapReveal>

        {/* 4. Work History & Track Record */}
        <GsapReveal variant="fade" as="div" delay={0.1} start="top 85%" once>
          <Experience />
        </GsapReveal>

        {/* 5. Technical Competencies & Skills */}
        <GsapReveal variant="slideUp" as="div" delay={0.1} once>
          <Skills />
        </GsapReveal>

        {/* 6. Impact & Transformation (Before / After) */}
        <GsapReveal variant="scale" as="div" delay={0.1} once>
          <BeforeAfter />
        </GsapReveal>

        {/* 7. About & Engineering Philosophy */}
        <GsapReveal variant="fade" as="div" delay={0.1} once>
          <About />
        </GsapReveal>

        {/* 8. Credentials & Accreditations */}
        <GsapReveal variant="fade" as="div" delay={0.1} once>
          <Credentials />
        </GsapReveal>

        {/* 9. Contact & Collaboration */}
        <GsapReveal variant="fade" as="div" delay={0.1} once>
          <Contact />
        </GsapReveal>
      </div>
    </>
  )
}

export default Home
