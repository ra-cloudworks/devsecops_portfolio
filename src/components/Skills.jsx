import Reveal from './Reveal'
import BlurTextReveal from './BlurTextReveal'
import { SKILLS } from '../data/skills'
import { useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
import { useInView } from 'framer-motion'
import FloatingParticles from './FloatingParticles'

function TechStackMarquee() {
  const allItems = SKILLS.flatMap(g => g.items)
  const doubled = [...allItems, ...allItems]
  const trackRef = useRef(null)
  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const ctx = gsap.context(() => { gsap.to(el, { x: -el.scrollWidth / 2, duration: 40, ease: 'none', repeat: -1 }) })
    return () => ctx.revert()
  }, [])
  return (
    <div className="relative overflow-hidden border-y border-line/20 py-6 my-10">
      <div ref={trackRef} className="flex w-max gap-6">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-3 rounded-full border border-line/20 px-5 py-2 text-sm text-fog/70 whitespace-nowrap">
            <span className="h-1.5 w-1.5 rounded-full bg-accent/60" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

const PROFICIENCY = [
  { category: 'Cloud Platforms', level: 92 },
  { category: 'Security Operations', level: 88 },
  { category: 'Infrastructure as Code', level: 90 },
  { category: 'Observability & SRE', level: 85 },
  { category: 'Programming', level: 82 },
  { category: 'AI & Data', level: 75 },
  { category: 'Containers', level: 80 },
  { category: 'Platform Engineering', level: 87 },
]

function SkillBar({ item, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    if (!inView || animated) return
    setAnimated(true)
    const bar = ref.current.querySelector('.skill-bar-fill')
    const label = ref.current.querySelector('.skill-bar-label')
    if (bar) {
      gsap.fromTo(bar, { width: '0%' }, { width: `${item.level}%`, duration: 1.4, delay: index * 0.1, ease: 'power3.out' })
    }
    if (label) {
      gsap.fromTo(label, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.6, delay: index * 0.1 + 0.6 })
    }
  }, [inView, animated, item.level, index])

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-fog/80">{item.category}</span>
        <span className="skill-bar-label font-mono text-xs text-accent/60 opacity-0">{item.level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-line/30 overflow-hidden">
        <div className="skill-bar-fill h-full rounded-full bg-gradient-to-r from-accent-dim to-accent" style={{ width: '0%' }} />
      </div>
    </div>
  )
}

function Skills() {
  return (
    <section id="skills" className="section-gradient py-24 md:py-32 border-t border-line relative overflow-hidden">


      <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent mb-4">Skills</p>
          <h2 className="font-display text-3xl md:text-5xl leading-tight text-bone max-w-2xl">
            <BlurTextReveal text="The stack behind the security." />
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 grid md:grid-cols-2 gap-x-16 gap-y-5">
            {PROFICIENCY.map((item, i) => (
              <SkillBar key={item.category} item={item} index={i} />
            ))}
          </div>
        </Reveal>

        <TechStackMarquee />

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
          {SKILLS.map((group, i) => (
            <Reveal key={group.category} delay={(i % 2) * 0.06} variant={i % 2 === 0 ? 'slideLeft' : 'slideRight'}>
              <div className="rounded-xl border border-line/30 bg-panel/50 p-5 backdrop-blur-sm hover:border-accent/30 hover:bg-accent/5 transition-all duration-500">
                <div className="flex items-center gap-2 mb-4">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/10 text-accent font-mono text-[10px]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-lg text-accent">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line/30 px-3.5 py-1.5 text-sm text-fog/70 hover:border-accent/40 hover:text-accent hover:bg-accent/10 transition-all duration-300 hover:shadow-[0_0_12px_-4px_rgba(255,255,255,0.2)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
