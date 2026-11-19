import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useEffect } from 'react'
import { gsap } from '../lib/gsap'
import Marquee from './Marquee'

const TECH = [
  'Google SecOps (Chronicle)', 'GCP Multi-Cloud', 'Microsoft Azure', 'Kubernetes / GKE',
  'Terraform IaC', 'MITRE ATT&CK', 'Python & FastAPI', 'React.js',
  'SIEM / SOAR Playbooks', 'GitHub Actions DevSecOps', 'BigQuery', 'Docker',
  'RAG / LLM SecOps Assistant', 'Microsoft Fabric', 'Zero-Trust Architecture',
]

const PILLARS = [
  { label: '6+ Years', sub: 'DevSecOps & SRE Experience', code: 'EXP-01' },
  { label: '300+', sub: 'Data Products on GCP Managed', code: 'PRD-02' },
  { label: '−70%', sub: 'Operational Cost Reduction', code: 'OPT-03' },
  { label: '1.5+ Yrs', sub: 'Onsite in Stockholm, Sweden', code: 'ONS-04' },
]

function Hero() {
  const ref = useRef(null)
  const headingRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctaRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 80])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.3])

  useEffect(() => {
    const heading = headingRef.current
    const subtitle = subtitleRef.current
    const cta = ctaRef.current
    if (!heading) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo(subtitle, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 })
        .fromTo(heading, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9 }, '-=0.4')
        .fromTo(cta, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
        .fromTo('.hero-metric', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 }, '-=0.4')
        .fromTo('.hero-marquee', { opacity: 0 }, { opacity: 1, duration: 0.7 }, '-=0.3')
    })
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={ref}
      id="top"
      className="relative pt-36 pb-16 md:pt-48 md:pb-24 overflow-hidden min-h-[95vh] flex flex-col justify-center bg-[#080e10]"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-10 right-0 w-[550px] h-[550px] bg-lime-400/[0.04] blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[450px] h-[450px] bg-emerald-500/[0.035] blur-[130px] rounded-full pointer-events-none" />

      <motion.div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10 w-full" style={{ y, opacity }}>
        
        {/* Eyebrow Label */}
        <div ref={subtitleRef} className="flex items-center gap-3 mb-8">
          <span className="w-8 h-[1px] bg-lime-400" />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-lime-400">
            SYSTEM DEFENSE &amp; CLOUD SRE / 00
          </span>
          <span className="hidden sm:inline-block font-mono text-[10px] text-white/30 border-l border-white/10 pl-3 uppercase tracking-wider">
            CHENNAI · STOCKHOLM ONSITE
          </span>
        </div>

        {/* Main Headline */}
        <h1
          ref={headingRef}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-[88px] font-bold tracking-[-0.06em] leading-[0.98] text-white max-w-5xl"
        >
          Security, reliability &amp;
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-300 via-lime-400 to-emerald-500">
            cloud automation.
          </span>
        </h1>

        {/* Lead Bio & Actions */}
        <div ref={ctaRef} className="mt-9 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="text-white/50 text-base md:text-lg leading-8 font-sans max-w-2xl">
              Senior DevSecOps Engineer with 6+ years across cloud security operations,
              SRE, and platform engineering on Google Cloud &amp; Microsoft Azure.
              Architecting detection engineering aligned to MITRE ATT&amp;CK, automated CI/CD
              guardrails, and observability frameworks that hold up under real production pressure.
            </p>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 rounded-xl bg-lime-400 px-6 py-4 font-mono text-xs font-bold text-[#080e10] hover:bg-lime-300 transition-all duration-200 shadow-[0_0_20px_rgba(163,230,53,0.3)]"
              >
                <span>EXPLORE ARCHITECTURES</span>
                <span className="text-sm">↗</span>
              </a>

              <a
                href="#terminal"
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-6 py-4 font-mono text-xs font-semibold text-white hover:border-lime-400/40 hover:text-lime-300 transition-all duration-200"
              >
                <span className="text-lime-400 font-bold">&gt;_</span>
                <span>OPEN SOC CONSOLE</span>
              </a>

              <a
                href="mailto:rogithannamalai27@gmail.com"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] px-5 py-4 font-mono text-xs font-medium text-white/50 hover:text-white hover:border-white/20 transition-all duration-200"
              >
                <span>CONTACT DIRECT</span>
              </a>
            </div>
          </div>

          {/* Metric Cards Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            {PILLARS.map((p) => (
              <div
                key={p.label}
                className="hero-metric group rounded-2xl border border-white/[0.08] bg-[#101a1b] p-5 transition-all duration-300 hover:border-lime-400/30 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[9px] tracking-[0.2em] text-lime-400/60 font-semibold">
                    {p.code}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-lime-400/60" />
                </div>
                <p className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                  {p.label}
                </p>
                <p className="mt-1 font-mono text-[11px] text-white/40 leading-snug">
                  {p.sub}
                </p>
                <div className="mt-4 h-[2px] bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-full bg-gradient-to-r from-lime-500 to-lime-300" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </motion.div>

      {/* Marquee Ticker */}
      <div className="hero-marquee mt-16 md:mt-24 border-y border-white/10 py-4 bg-white/[0.02]">
        <Marquee items={TECH} />
      </div>
    </section>
  )
}

export default Hero
