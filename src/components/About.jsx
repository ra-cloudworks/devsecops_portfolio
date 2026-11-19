import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from './Reveal'
import Counter from './Counter'

const STATS = [
  { to: 6, suffix: '+', label: 'Years of Experience', sub: 'SecOps, SRE, Cloud' },
  { to: 300, suffix: '+', label: 'Data Products Managed', sub: 'On Google Cloud Platform' },
  { to: 70, suffix: '%', label: 'Operational Cost Cut', sub: 'Via CI/CD & Auto-Sweeps' },
  { to: 4, suffix: '', label: 'Engineers Led', sub: 'Freelance & Client Delivery' },
  { to: 1.5, suffix: '+ yrs', label: 'Onsite in Stockholm', sub: 'Nordic Retail Client' },
]

const PILLARS = [
  {
    title: 'Zero-Trust Architecture',
    desc: 'Least-privilege IAM, automated container image signing, and OPA policy guardrails enforcing security before deploy.',
    badge: '01',
  },
  {
    title: 'Detection as Code',
    desc: 'YARA-L rules, UDM parsers, and MITRE ATT&CK mappings authored, reviewed, and versioned in Git pipelines.',
    badge: '02',
  },
  {
    title: 'Autonomous Self-Healing',
    desc: 'Converting manual runbooks into deterministic SOAR playbooks and Kubernetes controllers that heal incidents in seconds.',
    badge: '03',
  },
  {
    title: 'SLO-Driven Observability',
    desc: 'Unified telemetry across 300+ data products with error-budget burn rates, alerting before customers notice.',
    badge: '04',
  },
]

function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [20, -20])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.7, 1, 1, 0.7])

  return (
    <motion.section
      ref={ref}
      id="about"
      className="relative overflow-hidden bg-[#080e10] py-24 md:py-32 border-t border-white/10"
      style={{ y, opacity }}
    >
      {/* Background decoration */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-emerald-500/[0.035] blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        
        {/* Top 2-Column Section Header */}
        <div className="grid md:grid-cols-12 gap-10 md:gap-12 items-start mb-16">
          <Reveal className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-[1px] bg-lime-400" />
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-lime-400">
                CORE PHILOSOPHY / 06
              </span>
            </div>

            <h2 className="text-4xl md:text-6xl lg:text-[72px] font-bold tracking-[-0.06em] leading-[0.98] text-white">
              SecOps &amp;
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-300 via-lime-400 to-emerald-500">
                Reliability Scale.
              </span>
            </h2>

            <div className="mt-8 flex flex-wrap gap-2 font-mono text-xs">
              <span className="rounded-lg border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-lime-300 font-semibold">Ex-TCS Sweden</span>
              <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 text-white/70">Google Cloud Certified</span>
              <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 text-white/70">MITRE ATT&amp;CK</span>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-7">
            <div className="space-y-5 text-white/50 text-base md:text-lg leading-8 font-sans">
              <p>
                I am a <strong className="text-white font-semibold">Senior DevSecOps Engineer</strong> with 6+ years of specialized experience spanning
                cloud security operations, site reliability engineering, platform automation, and full-stack development on
                <span className="text-lime-300 font-medium"> Google Cloud Platform (GCP)</span>, <span className="text-lime-300 font-medium">Microsoft Azure</span>,
                and <span className="text-lime-300 font-medium">Google Security Operations (Chronicle)</span>.
              </p>
              <p>
                My background includes <strong className="text-white font-semibold">1.5+ years onsite in Stockholm, Sweden</strong> supporting a multinational retail client,
                managing reliability for 300+ data products on GCP, architecting monitoring frameworks, and cutting operational costs by 70%.
              </p>
              <p>
                Concurrently, I lead an independent freelance consulting practice delivering Google SecOps (Chronicle) SIEM/SOAR implementations,
                custom Logstash UDM parsers, detection engineering aligned to MITRE ATT&amp;CK, and context-aware AI incident chatbots — leading a team of 4 full-stack developers.
              </p>
            </div>
          </Reveal>
        </div>

        {/* 4 Core Engineering Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch mb-14">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.06} variant="fade">
              <div className="group relative h-full rounded-2xl border border-white/[0.09] bg-[#101819] p-6 transition-all duration-300 hover:border-lime-400/40 hover:-translate-y-1 flex flex-col justify-between overflow-hidden">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs font-bold text-lime-400">
                      PILLAR / {pillar.badge}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-lime-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2.5 tracking-tight group-hover:text-lime-200 transition-colors">{pillar.title}</h3>
                  <p className="text-xs text-white/50 leading-relaxed font-sans">{pillar.desc}</p>
                </div>

                <div className="mt-6 h-[1px] w-full bg-white/10 relative overflow-hidden">
                  <div className="absolute inset-y-0 left-0 w-0 bg-lime-400 transition-all duration-700 group-hover:w-full" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Dynamic Metric Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05} variant="scale">
              <div className="rounded-2xl border border-white/[0.08] bg-[#101a1b] p-5 text-center group h-full flex flex-col justify-center transition-all hover:border-lime-400/30">
                <p className="text-3xl md:text-4xl font-extrabold text-white font-display">
                  <Counter to={s.to} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-xs font-semibold text-lime-300 font-sans">{s.label}</p>
                <p className="mt-0.5 text-[10px] text-white/40 font-mono">{s.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export default About
