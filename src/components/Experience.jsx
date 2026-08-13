import { useState, useRef } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import Reveal from './Reveal'
import BlurTextReveal from './BlurTextReveal'
import { EXPERIENCE } from '../data/experience'
import FloatingParticles from './FloatingParticles'

function TimelineDot({ active }) {
  return (
    <span className={`relative flex h-3 w-3 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${active ? 'bg-accent shadow-[0_0_10px_rgba(255,255,255,0.4)]' : 'bg-line/30'}`}>
      <span className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${active ? 'bg-ink' : 'bg-line/50'}`} />
    </span>
  )
}

function ExperienceItem({ item, index }) {
  const [open, setOpen] = useState(index === 0)
  const isActive = open

  return (
    <Reveal delay={index * 0.06} className="relative">
      <div className="flex gap-4 md:gap-6">
        <div className="flex flex-col items-center pt-6">
          <TimelineDot active={isActive} />
          {index < EXPERIENCE.length - 1 && (
            <div className={`w-px flex-1 transition-colors duration-500 ${isActive ? 'bg-accent/30' : 'bg-line/10'}`} />
          )}
        </div>

        <div className={`flex-1 border border-line/10 rounded-xl transition-all duration-500 ${isActive ? 'border-accent/20 bg-accent/[0.02]' : 'hover:border-line/30'}`}>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="w-full grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-start py-6 px-5 md:px-6 text-left group"
          >
            <span className="md:col-span-2 font-mono text-xs text-accent/60 group-hover:text-accent transition-colors">
              {item.period}
            </span>

            <span className="md:col-span-8">
              <span className="block font-display text-lg md:text-xl text-bone group-hover:text-accent transition-colors">
                {item.role}
              </span>
              <span className="block mt-0.5 text-sm text-fog/50">
                {item.company} · {item.location}
              </span>
            </span>

            <span className="md:col-span-2 flex md:justify-end">
              <motion.span
                animate={{ rotate: open ? 45 : 0 }}
                transition={{ duration: 0.3 }}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-line/30 text-accent/60 group-hover:border-accent/40 group-hover:text-accent text-sm"
              >
                +
              </motion.span>
            </span>
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="pb-6 px-5 md:px-6 md:ml-[calc(100%/6+1rem)] md:w-4/6">
                  <ul className="space-y-3 border-l border-accent/20 pl-4">
                    {item.points.map((p) => (
                      <li key={p} className="relative flex gap-3 text-fog/60 text-sm md:text-base leading-relaxed">
                        <span className="absolute -left-4 top-[0.6em] h-1 w-1 rounded-full bg-accent/40" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Reveal>
  )
}

function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const secOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.5, 1, 1, 0.5])

  return (
    <motion.section ref={ref} id="work" className="py-24 md:py-32 border-t border-line relative overflow-hidden" style={{ opacity: secOpacity }}>


      <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent mb-4">Experience</p>
          <h2 className="font-display text-3xl md:text-5xl leading-tight text-bone max-w-2xl">
            <BlurTextReveal text="Six years securing cloud platforms & keeping them running." />
          </h2>
        </Reveal>

        <div className="mt-14 space-y-2">
          {EXPERIENCE.map((item, i) => (
            <ExperienceItem key={item.role + item.period} item={item} index={i} />
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export default Experience
