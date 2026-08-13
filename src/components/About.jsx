import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from './Reveal'
import BlurTextReveal from './BlurTextReveal'
import Counter from './Counter'
import FloatingParticles from './FloatingParticles'

const STATS = [
  { to: 6, suffix: '+', label: 'Years of experience' },
  { to: 300, suffix: '+', label: 'Data products managed on GCP' },
  { to: 70, suffix: '%', label: 'Operational cost reduced' },
  { to: 4, suffix: '', label: 'Developers led, freelance' },
  { to: 1.5, suffix: '+ yrs', label: 'Onsite in Stockholm, Sweden' },
]

function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [40, -40])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.6, 1, 1, 0.6])

  return (
    <motion.section ref={ref} id="about" className="section-gradient-alt py-24 md:py-32 border-t border-line/40 relative overflow-hidden" style={{ y, opacity }}>

      <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10">
        <div className="grid md:grid-cols-12 gap-10 md:gap-6">
          <Reveal className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent mb-4 flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-accent" />
              About
            </p>
            <h2 className="font-display text-3xl md:text-4xl leading-tight text-bone">
              <BlurTextReveal text="SecOps, SRE & platform engineering at scale." />
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-8">
            <div className="space-y-5 text-fog/70 text-base md:text-lg leading-relaxed">
              <p>
                Senior DevSecOps Engineer with 6 years of experience across
                security operations, site reliability engineering, platform
                engineering, cloud infrastructure, and full-stack development on
                Google Cloud Platform, Microsoft Azure, Google Security
                Operations (SecOps), and Microsoft Fabric. Hands-on expertise in
                SIEM and SOAR operations, detection engineering aligned to MITRE
                ATT&amp;CK, Terraform, GitHub Actions, Python, React.js, and CI/CD
                automation — with a proven record of building observability and
                monitoring frameworks, automating compliance processes, and
                reducing operational costs by 70%.
              </p>
              <p>
                Includes 1.5+ years onsite in Stockholm, Sweden supporting a
                multinational retail client, plus an independent freelance
                practice delivering security operations engineering, AI-powered
                RAG/LLM applications, and web solutions — leading a team of 4
                full-stack developers.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-6">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} variant="scale">
              <div className="rounded-xl border border-line/30 bg-panel/60 px-5 py-6 text-center backdrop-blur-sm hover:border-accent/30 hover:bg-accent/5 transition-all duration-500 group">
                <p className="font-display text-4xl md:text-5xl text-accent group-hover:scale-105 transition-transform duration-500">
                  <Counter to={s.to} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm text-fog/60">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export default About
