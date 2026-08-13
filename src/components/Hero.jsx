import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useEffect } from 'react'
import { gsap } from '../lib/gsap'
import MagneticButton from './MagneticButton'
import Marquee from './Marquee'
import FloatingParticles from './FloatingParticles'

const TECH = [
  'GCP', 'Azure', 'Google SecOps', 'Terraform', 'MITRE ATT&CK',
  'Kubernetes', 'Python', 'React', 'SIEM / SOAR', 'FastAPI',
  'BigQuery', 'Docker', 'GitHub Actions', 'RAG / LLM', 'Microsoft Fabric',
]

const FLOATING_BADGES = [
  { label: 'GCP', x: 80, y: 15, size: 'sm' },
  { label: 'Azure', x: 15, y: 20, size: 'sm' },
  { label: 'Python', x: 85, y: 70, size: 'sm' },
  { label: 'K8s', x: 10, y: 65, size: 'sm' },
  { label: 'SIEM', x: 90, y: 45, size: 'xs' },
  { label: 'Terraform', x: 8, y: 45, size: 'xs' },
  { label: 'MITRE', x: 75, y: 85, size: 'xs' },
  { label: 'Docker', x: 20, y: 80, size: 'xs' },
]

function Badge({ label, x, y, size }) {
  const sizeClass = size === 'sm' ? 'text-[10px] px-3 py-1.5' : 'text-[8px] px-2 py-1'
  return (
    <motion.span
      className={`pointer-events-none absolute rounded-full border border-accent/30 bg-ink/5 backdrop-blur-sm ${sizeClass} font-mono uppercase tracking-wider text-accent/70`}
      style={{ left: `${x}%`, top: `${y}%` }}
      animate={{
        y: [0, -8, 0, 6, 0],
        opacity: [0.3, 0.6, 0.3, 0.5, 0.3],
      }}
      transition={{
        duration: 6 + Math.random() * 4,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: Math.random() * 3,
      }}
    >
      {label}
    </motion.span>
  )
}

function Hero() {
  const ref = useRef(null)
  const headingRef = useRef(null)
  const subtitleRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.3])

  useEffect(() => {
    const heading = headingRef.current
    const subtitle = subtitleRef.current
    if (!heading) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo(subtitle, { opacity: 0, y: 20, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9 })
        .fromTo(heading, { opacity: 0, y: 40, filter: 'blur(14px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2 }, '-=0.6')
        .fromTo('.hero-cta', { opacity: 0, y: 40, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, stagger: 0.15 }, '-=0.5')
        .fromTo('.hero-marquee', { opacity: 0 }, { opacity: 1, duration: 0.8 }, '-=0.3')
    })
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} id="top" className="relative pt-40 pb-16 md:pt-52 md:pb-24 overflow-hidden min-h-screen flex flex-col justify-center">


      {FLOATING_BADGES.map((b) => (
        <Badge key={b.label} {...b} />
      ))}

      <motion.div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10" style={{ y, opacity }}>
        <p
          ref={subtitleRef}
          className="font-mono text-xs md:text-sm uppercase tracking-[0.25em] text-accent/80 mb-6 flex items-center gap-2"
        >
          <span className="flex h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
          Senior DevSecOps Engineer — Chennai, Tamil Nadu, India
        </p>

        <h1 className="font-display font-medium text-[13vw] leading-[0.95] md:text-[6.4vw] md:leading-[0.95] tracking-tight text-bone">
          <div className="overflow-hidden inline-block">
            <span ref={headingRef} className="bg-gradient-to-r from-bone via-bone/90 to-accent/70 bg-clip-text text-transparent bg-[length:200%_100%]" style={{ animation: 'text-shimmer 6s ease-in-out infinite' }}>
              Security, reliability & automation across cloud platforms.
            </span>
          </div>
        </h1>

        <div className="hero-cta mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-md">
            <p className="text-fog/70 text-base md:text-lg leading-relaxed">
              Senior DevSecOps Engineer with 6 years across security operations,
              SRE, and platform engineering on GCP &amp; Azure — building detection
              engineering, observability, and automation that hold up under real incidents.
            </p>
            <div className="mt-4 flex items-center gap-3 text-xs text-fog/40 font-mono">
              <span className="flex items-center gap-1"><span className="h-1 w-1 rounded-full bg-accent/60" /> 6+ yrs</span>
              <span className="flex items-center gap-1"><span className="h-1 w-1 rounded-full bg-accent/60" /> 300+ products</span>
              <span className="flex items-center gap-1"><span className="h-1 w-1 rounded-full bg-accent/60" /> 70% cost reduced</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <MagneticButton
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black hover:opacity-90 transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(255,255,255,0.4)] hover:shadow-[0_6px_28px_-4px_rgba(255,255,255,0.55)]"
            >
              View experience
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </MagneticButton>
            <a
              href="mailto:rogithannamalai27@gmail.com"
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-bone/80 hover:border-accent hover:text-accent hover:bg-accent/8 transition-all duration-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent/80" />
              Email me
            </a>
          </div>
        </div>
      </motion.div>

      <div className="hero-marquee mt-20 border-y border-line/40 py-4">
        <Marquee items={TECH} />
      </div>
    </section>
  )
}

export default Hero
