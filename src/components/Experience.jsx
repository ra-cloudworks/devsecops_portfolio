import { useState, useRef } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import Reveal from './Reveal'
import { EXPERIENCE } from '../data/experience'

function TimelineDot({ active }) {
  return (
    <span
      className={`relative flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
        active ? 'bg-lime-400/20 border-2 border-lime-400 shadow-[0_0_12px_rgba(163,230,53,0.4)]' : 'bg-white/[0.04] border-2 border-white/20'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
          active ? 'bg-lime-400' : 'bg-transparent'
        }`}
      />
    </span>
  )
}

function ExperienceItem({ item, index, isOpen, onToggle }) {
  const isStockholm = item.location.includes('Stockholm')
  const isFreelance = item.company.includes('Self-Employed')

  return (
    <Reveal delay={index * 0.05} className="relative">
      <div className="flex gap-4 md:gap-6">
        {/* Timeline connector on left */}
        <div className="flex flex-col items-center pt-6">
          <TimelineDot active={isOpen} />
          {index < EXPERIENCE.length - 1 && (
            <div
              className={`w-0.5 flex-1 transition-colors duration-300 ${
                isOpen ? 'bg-lime-400/30' : 'bg-white/10'
              }`}
            />
          )}
        </div>

        {/* Tech Card */}
        <div
          className={`group relative flex-1 mb-5 rounded-2xl border transition-all duration-500 overflow-hidden ${
            isOpen
              ? 'border-lime-400/40 bg-[#101a1b] shadow-xl'
              : 'border-white/[0.09] bg-[#101819] hover:border-lime-400/30 hover:-translate-y-1'
          }`}
        >
          {/* Watermark Number */}
          <span className="absolute -right-2 -top-8 text-[110px] font-black text-white/[0.02] leading-none pointer-events-none transition-all duration-500 group-hover:text-lime-300/[0.05]">
            {String(index + 1).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={onToggle}
            className="w-full grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start py-6 px-6 md:px-8 text-left group cursor-pointer relative z-10"
          >
            {/* Period Column */}
            <div className="md:col-span-3">
              <span className="font-mono text-xs text-lime-400 font-bold block">
                {item.period}
              </span>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {isStockholm && (
                  <span className="rounded-lg border border-blue-400/30 bg-blue-500/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-blue-300 font-semibold">
                    🇸🇪 STOCKHOLM ONSITE
                  </span>
                )}
                {isFreelance && (
                  <span className="rounded-lg border border-lime-400/30 bg-lime-400/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-lime-300 font-semibold">
                    FREELANCE PRACTICE
                  </span>
                )}
              </div>
            </div>

            {/* Role & Company Column */}
            <div className="md:col-span-8">
              <span className="block font-display text-lg md:text-xl text-white group-hover:text-lime-300 transition-colors font-bold tracking-tight">
                {item.role}
              </span>
              <span className="block mt-1 text-xs md:text-sm text-white/50 font-sans">
                <span className="text-white/80 font-semibold">{item.company}</span> · {item.location}
              </span>
            </div>

            {/* Toggle Button Column */}
            <div className="md:col-span-1 flex md:justify-end items-center">
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.2 }}
                className={`flex h-8 w-8 items-center justify-center rounded-lg border text-sm font-mono transition-colors ${
                  isOpen
                    ? 'border-lime-400 text-lime-400 bg-lime-400/10'
                    : 'border-white/10 text-white/40 group-hover:border-lime-400/40 group-hover:text-lime-400'
                }`}
              >
                +
              </motion.span>
            </div>
          </button>

          {/* Expanded Bullet Points */}
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden relative z-10"
              >
                <div className="pb-6 px-6 md:px-8">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6">
                    <div className="hidden md:block md:col-span-3" />
                    <div className="md:col-span-9 border-l border-lime-400/30 pl-5 py-1 space-y-3">
                      {item.points.map((p, idx) => (
                        <p
                          key={idx}
                          className="text-white/60 text-xs md:text-sm leading-relaxed relative flex items-start gap-3 font-sans"
                        >
                          <span className="text-lime-400 text-xs mt-0.5 shrink-0">✳</span>
                          <span>{p}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Lime Line on Hover */}
          <div className="h-[1px] w-full bg-white/10 relative overflow-hidden">
            <div className={`absolute inset-y-0 left-0 bg-lime-400 transition-all duration-700 ${isOpen ? 'w-full' : 'w-0 group-hover:w-full'}`} />
          </div>
        </div>
      </div>
    </Reveal>
  )
}

function Experience() {
  const [openItems, setOpenItems] = useState({ 0: true })
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const secOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.7, 1, 1, 0.7])

  const toggleItem = (idx) => {
    setOpenItems((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }))
  }

  const expandAll = () => {
    const all = {}
    EXPERIENCE.forEach((_, i) => (all[i] = true))
    setOpenItems(all)
  }

  const collapseAll = () => {
    setOpenItems({})
  }

  return (
    <motion.section
      ref={ref}
      id="work"
      className="relative overflow-hidden bg-[#080e10] py-24 md:py-32 border-t border-white/10"
      style={{ opacity: secOpacity }}
    >
      {/* Background decoration */}
      <div className="absolute top-1/4 left-0 w-[450px] h-[450px] bg-emerald-500/[0.035] blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        
        {/* Section Header */}
        <Reveal>
          <div className="grid lg:grid-cols-[1fr_320px] gap-10 items-end mb-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[1px] bg-lime-400" />
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-lime-400">
                  CAREER TRAJECTORY / 03
                </span>
              </div>

              <h2 className="text-5xl md:text-7xl lg:text-[80px] font-bold tracking-[-0.06em] leading-[0.98] text-white">
                Experience &amp;
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-300 via-lime-400 to-emerald-500">
                  Work History.
                </span>
              </h2>
            </div>

            <div className="flex flex-col gap-4">
              <p className="font-sans text-sm leading-6 text-white/45">
                Over 6 years securing mission-critical platforms, executing multi-cloud migrations, and leading reliability teams.
              </p>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={expandAll}
                  className="font-mono text-xs text-white/60 hover:text-lime-300 border border-white/10 bg-white/[0.03] px-3.5 py-1.5 rounded-lg hover:border-lime-400/40 transition-colors cursor-pointer"
                >
                  EXPAND ALL
                </button>
                <button
                  onClick={collapseAll}
                  className="font-mono text-xs text-white/60 hover:text-lime-300 border border-white/10 bg-white/[0.03] px-3.5 py-1.5 rounded-lg hover:border-lime-400/40 transition-colors cursor-pointer"
                >
                  COLLAPSE ALL
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Timeline Items */}
        <div className="space-y-1">
          {EXPERIENCE.map((item, i) => (
            <ExperienceItem
              key={item.role + item.period}
              item={item}
              index={i}
              isOpen={!!openItems[i]}
              onToggle={() => toggleItem(i)}
            />
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export default Experience
