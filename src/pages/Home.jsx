import { useState } from 'react'
import Navbar from '../components/Navbar'
import SiteBackground from '../components/SiteBackground'
import ScrollProgress from '../components/ScrollProgress'
// import CursorGlow from '../components/CursorGlow'
import PageReveal from '../components/PageReveal'
import LoadingScreen from '../components/LoadingScreen'
import Hero from '../components/Hero'
import About from '../components/About'
import Experience from '../components/Experience'
import Skills from '../components/Skills'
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
        style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.5s' }}
      >
        <PageReveal />
        {/* <SiteBackground /> */}
        {/* <CursorGlow /> */}
        <ScrollProgress />
        <Navbar />

        {/* 1 — Hero */}
        <Hero />

        {/* 2 — Experience */}
        <GsapReveal variant="clip" as="div" delay={0.1} start="top 80%" once>
          <Experience />
        </GsapReveal>

        {/* 3 — Skills */}
        <GsapReveal variant="slideUp" as="div" delay={0.1} once>
          <Skills />
        </GsapReveal>

        {/* 4 — About */}
        <GsapReveal variant="skew" as="div" once>
          <About />
        </GsapReveal>

        {/* 5 — Impact (BeforeAfter) */}
        <div className="min-h-screen flex flex-col justify-center py-24 md:py-32 border-t border-line/40 px-8 md:px-16 lg:px-24 section-gradient">
          <GsapReveal variant="scale" as="div" delay={0.1} once>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent mb-4">Impact</p>
            <h2 className="font-display text-3xl md:text-5xl leading-tight text-bone max-w-2xl mb-12">
              Before &amp; after — the transformation.
            </h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl">
              {/* Before */}
              <div className="rounded-2xl border border-red-400/20 bg-panel/60 p-6 backdrop-blur-sm">
                <span className="w-fit rounded-full border border-red-500/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-red-500/80 mb-4 block">Before</span>
                <h3 className="font-display text-2xl text-bone mb-5">Manual, siloed operations.</h3>
                <div className="space-y-2.5">
                  {[
                    { sev: 'P1', text: 'Prod outage — unassigned', age: '4h' },
                    { sev: 'P2', text: 'SLA breached, no runbook', age: '11h' },
                    { sev: 'P1', text: 'Alert storm, no correlation', age: '2h' },
                    { sev: 'P3', text: 'Manual failover, tribal knowledge', age: '1d' },
                  ].map((t) => (
                    <div key={t.text} className="flex items-center gap-3 rounded-lg border border-red-500/15 bg-red-500/5 px-4 py-3">
                      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${t.sev === 'P1' ? 'bg-red-500' : t.sev === 'P2' ? 'bg-amber-500' : 'bg-blue-500'}`} />
                      <span className="font-mono text-xs text-red-500/80">{t.sev}</span>
                      <span className="truncate text-sm text-fog/80">{t.text}</span>
                      <span className="ml-auto shrink-0 font-mono text-xs text-fog/50">{t.age}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-fog/50 font-mono mt-4">✦ 8 avg incidents/week · 4h+ MTTR</p>
              </div>

              {/* After */}
              <div className="rounded-2xl border border-accent/20 bg-panel/60 p-6 backdrop-blur-sm">
                <span className="w-fit rounded-full border border-accent/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-accent/80 mb-4 block">After</span>
                <h3 className="font-display text-2xl text-bone mb-5">Automated, observable, secured.</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'SLO attainment', value: '99.95%' },
                    { label: 'MTTR reduction', value: '−70%' },
                    { label: 'Auto-remediated', value: '128' },
                    { label: 'Open P1s', value: '0' },
                  ].map((m) => (
                    <div key={m.label} className="rounded-xl border border-accent/20 bg-accent/5 px-5 py-4">
                      <p className="font-display text-2xl text-accent md:text-3xl">{m.value}</p>
                      <p className="mt-1 text-xs text-fog/70">{m.label}</p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-fog/50 font-mono mt-4">✦ 0 P1s open · 70% cost reduction</p>
              </div>
            </div>
          </GsapReveal>
        </div>

        {/* 6 — Credentials */}
        <GsapReveal variant="blur" as="div" delay={0.1} once>
          <Credentials />
        </GsapReveal>

        {/* 7 — Contact */}
        <GsapReveal variant="fade" as="div" delay={0.15} once>
          <Contact />
        </GsapReveal>
      </div>
    </>
  )
}

export default Home
