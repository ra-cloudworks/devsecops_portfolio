import { useState, useRef, useEffect } from 'react'
import Reveal from './Reveal'
import { SKILLS } from '../data/skills'
import { gsap } from '../lib/gsap'
import { useInView } from 'framer-motion'

const PROFICIENCY = [
  { category: 'Google SecOps & SIEM / SOAR', level: 94, highlight: 'Chronicle, UDM, YARA-L', code: 'SEC-01' },
  { category: 'Cloud Infrastructure', level: 92, highlight: 'GCP, Azure, 300+ Data Products', code: 'CLD-02' },
  { category: 'Infrastructure as Code', level: 90, highlight: 'Terraform, OPA, Policy-as-Code', code: 'IAC-03' },
  { category: 'Platform Engineering & GKE', level: 88, highlight: 'Docker, Microservices', code: 'PLT-04' },
  { category: 'CI/CD DevSecOps', level: 88, highlight: 'GitHub Actions, Trivy', code: 'CIC-05' },
  { category: 'Observability & SRE', level: 86, highlight: 'SLO/SLI, Prometheus', code: 'SRE-06' },
  { category: 'Python & Backend Engineering', level: 84, highlight: 'FastAPI, REST APIs, Pipelines', code: 'DEV-07' },
  { category: 'AI / RAG Incident Assistants', level: 78, highlight: 'LangChain, Vector DB', code: 'AI-08' },
]

function TechStackMarquee() {
  const items = SKILLS.flatMap((group) => group.items)
  const doubled = [...items, ...items]
  const trackRef = useRef(null)

  useEffect(() => {
    const el = trackRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.to(el, {
        x: -el.scrollWidth / 2,
        duration: 50,
        ease: 'none',
        repeat: -1,
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <div className="relative overflow-hidden border-y border-white/10 py-5 my-16">
      <div className="flex items-center gap-3 mb-5">
        <span className="h-1.5 w-1.5 rounded-full bg-lime-400 animate-pulse" />
        <span className="text-[10px] uppercase tracking-[0.3em] font-mono text-white/40">
          Technology Ecosystem
        </span>
      </div>

      <div className="flex overflow-hidden">
        <div ref={trackRef} className="flex w-max gap-3">
          {doubled.map((item, i) => (
            <div
              key={`${item}-${i}`}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 whitespace-nowrap hover:border-lime-400/40 transition-colors"
            >
              <span className="text-lime-400 text-xs">✳</span>
              <span className="font-mono text-xs tracking-wide text-white/65">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SkillBar({ item, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })

  useEffect(() => {
    if (!inView) return

    const el = ref.current
    if (!el) return

    const bar = el.querySelector('.skill-progress')
    const number = el.querySelector('.skill-number')

    const ctx = gsap.context(() => {
      gsap.to(bar, {
        width: `${item.level}%`,
        duration: 1.5,
        delay: index * 0.08,
        ease: 'power3.out',
      })

      gsap.fromTo(
        number,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: index * 0.08 + 0.4,
        }
      )
    }, el)

    return () => ctx.revert()
  }, [inView, item.level, index])

  return (
    <div
      ref={ref}
      className="group rounded-2xl border border-white/[0.08] bg-[#101a1b] p-5 transition-all duration-300 hover:border-lime-400/30 hover:-translate-y-1"
    >
      <div className="flex items-center justify-between mb-5">
        <span className="font-mono text-[9px] tracking-[0.2em] text-lime-400/60 font-semibold">
          {item.code}
        </span>
        <span className="skill-number font-mono text-sm font-bold text-lime-300 opacity-0">
          {item.level}%
        </span>
      </div>

      <h3 className="text-sm md:text-base font-semibold text-white/90 mb-2">
        {item.category}
      </h3>

      <p className="text-[11px] text-white/35 font-mono mb-5">
        {item.highlight}
      </p>

      <div className="h-[3px] bg-white/10 rounded-full overflow-hidden">
        <div
          className="skill-progress h-full rounded-full"
          style={{
            width: '0%',
            background: 'linear-gradient(90deg, #84cc16, #d9f99d)',
            boxShadow: '0 0 12px rgba(163,230,53,0.4)',
          }}
        />
      </div>
    </div>
  )
}

function Skills() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredGroups = SKILLS.map((group) => ({
    ...group,
    items: group.items.filter((item) =>
      item.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.category.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((group) => group.items.length > 0)

  const filteredProficiency = PROFICIENCY.filter((item) =>
    `${item.category} ${item.highlight}`.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const totalSkills = SKILLS.reduce(
    (total, group) => total + group.items.length,
    0
  )

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#080e10] py-24 md:py-32"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-lime-400/[0.035] blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/[0.04] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">

        {/* SECTION HEADER */}
        <Reveal>
          <div className="grid lg:grid-cols-[1fr_300px] gap-12 items-end mb-20">

            <div>
              <div className="flex items-center gap-3 mb-7">
                <span className="w-8 h-[1px] bg-lime-400" />
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-lime-400">
                  Technical Intelligence / 01
                </span>
              </div>

              <h2 className="text-5xl md:text-7xl lg:text-[82px] font-bold tracking-[-0.06em] leading-[0.98] text-white">
                Skills &amp;
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-300 via-lime-400 to-emerald-500">
                  Expertise.
                </span>
              </h2>

              <p className="max-w-xl mt-7 text-sm md:text-base leading-7 text-white/45 font-sans">
                Engineering secure, scalable and resilient digital
                infrastructure through modern cloud technologies,
                automation and intelligent security operations.
              </p>
            </div>

            {/* Search */}
            <div className="space-y-4">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/35">
                Explore capabilities
              </div>

              <div className="relative">
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search technologies..."
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-4 pl-5 pr-12 text-sm text-white placeholder:text-white/25 outline-none transition-all focus:border-lime-400/60 focus:bg-white/[0.07]"
                />

                <span className="absolute right-5 top-1/2 -translate-y-1/2 text-lime-400">
                  ↗
                </span>
              </div>

              <div className="flex justify-between text-[10px] font-mono text-white/30">
                <span>LIVE SKILL DIRECTORY</span>
                <span>{totalSkills} TECHNOLOGIES</span>
              </div>
            </div>

          </div>
        </Reveal>

        {/* EXPERTISE DASHBOARD */}
        <Reveal delay={0.1}>
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-lime-400 mb-2">
                01 / Core competencies
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Technical Proficiency
              </h3>
            </div>

            <span className="hidden sm:block text-[10px] font-mono text-white/30">
              PERFORMANCE MATRIX
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredProficiency.map((item, index) => (
              <SkillBar
                key={item.code}
                item={item}
                index={index}
              />
            ))}

            {filteredProficiency.length === 0 && (
              <p className="col-span-full text-sm text-white/40 py-8">
                No matching proficiency areas found.
              </p>
            )}
          </div>
        </Reveal>

        {/* TECH STACK */}
        <TechStackMarquee />

        {/* SKILLS DIRECTORY */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-lime-400 mb-2">
              02 / Technology directory
            </p>

            <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Tools &amp; Technologies
            </h3>
          </div>

          <span className="text-xs font-mono text-white/30">
            {filteredGroups.length.toString().padStart(2, '0')} CATEGORIES FOUND
          </span>
        </div>

        {/* CATEGORY CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {filteredGroups.map((group, index) => (
            <Reveal
              key={group.category}
              delay={(index % 3) * 0.07}
              variant="fade"
            >
              <div className="group relative h-full min-h-[220px] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101819] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-lime-400/40">

                {/* Background number */}
                <span className="absolute -right-2 -top-8 text-[110px] font-black text-white/[0.025] leading-none pointer-events-none transition-all duration-500 group-hover:text-lime-300/[0.07]">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="relative z-10 flex flex-col h-full">

                  <div className="flex items-center justify-between mb-9">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-lime-400">
                      CAPABILITY / {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="h-8 w-8 flex items-center justify-center rounded-lg border border-white/10 text-white/40 group-hover:text-lime-400 group-hover:border-lime-400/40 transition-all">
                      ↗
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-white mb-5 tracking-tight group-hover:text-lime-200 transition-colors">
                    {group.category}
                  </h4>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.035] px-3 py-2 font-mono text-[10px] text-white/55 transition-all duration-300 group-hover:border-lime-400/20 group-hover:text-white/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 h-[1px] w-full bg-white/10 relative overflow-hidden">
                    <div className="absolute inset-y-0 left-0 w-0 bg-lime-400 transition-all duration-700 group-hover:w-full" />
                  </div>

                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {filteredGroups.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] py-16 text-center">
            <p className="text-white/60 text-sm">
              No technologies found. Try another search.
            </p>
          </div>
        )}

        {/* FOOTER */}
        <div className="mt-20 pt-7 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-4">
          <span className="font-mono text-[10px] tracking-[0.2em] text-white/30">
            CONTINUOUS LEARNING / CONSTANT EVOLUTION
          </span>

          <span className="font-mono text-[10px] tracking-[0.2em] text-lime-400/70">
            BUILT FOR RESILIENCE.
          </span>
        </div>

      </div>
    </section>
  )
}

export default Skills
