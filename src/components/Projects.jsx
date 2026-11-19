import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Reveal from './Reveal'
import { PROJECTS } from '../data/projects'

const CATEGORIES = ['All', 'SecOps & SIEM', 'DevSecOps & CI/CD', 'SRE & Observability', 'AI & Automation']

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group relative h-full rounded-2xl border border-white/[0.09] bg-[#101819] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-lime-400/40 flex flex-col justify-between overflow-hidden"
    >
      {/* Background Watermark Number */}
      <span className="absolute -right-2 -top-8 text-[110px] font-black text-white/[0.025] leading-none pointer-events-none transition-all duration-500 group-hover:text-lime-300/[0.07]">
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="relative z-10">
        {/* Category Header */}
        <div className="flex items-center justify-between mb-6">
          <span className="font-mono text-[10px] tracking-[0.2em] text-lime-400 font-semibold">
            {project.category} / 0{index + 1}
          </span>

          <span className="h-8 w-8 flex items-center justify-center rounded-lg border border-white/10 text-white/40 group-hover:text-lime-400 group-hover:border-lime-400/40 transition-all">
            ↗
          </span>
        </div>

        {/* Title & Role */}
        <h3 className="text-xl md:text-2xl font-bold text-white mb-2 tracking-tight group-hover:text-lime-200 transition-colors">
          {project.title}
        </h3>
        <p className="font-mono text-xs text-lime-400/70 mb-4">
          {project.role} · <span className="text-white/40">{project.period}</span>
        </p>

        {/* Summary */}
        <p className="text-sm leading-relaxed text-white/50 mb-6 font-sans">
          {project.summary}
        </p>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 text-center"
            >
              <p className="text-lg md:text-xl font-bold text-lime-300 font-display">{m.value}</p>
              <p className="mt-0.5 text-[9px] font-mono uppercase tracking-wider text-white/40">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Expandable Architecture Pipeline */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden mb-6 space-y-4"
            >
              <div className="rounded-xl border border-lime-400/20 bg-lime-400/[0.04] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-lime-400 mb-2 font-bold flex items-center gap-2">
                  <span>✳</span> Topology Pipeline
                </p>
                <p className="font-mono text-xs text-white/80 leading-relaxed bg-[#080e10] p-3 rounded-lg border border-white/10">
                  {project.architecture}
                </p>
              </div>

              <div className="space-y-2 pt-1">
                <p className="font-mono text-xs uppercase tracking-wider text-white/70 font-semibold">
                  Engineering Scope:
                </p>
                <ul className="space-y-2 border-l border-lime-400/30 pl-4">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="text-xs text-white/50 leading-relaxed font-sans relative">
                      <span className="absolute -left-[1.3rem] top-1.5 h-1.5 w-1.5 rounded-full bg-lime-400" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="relative z-10">
        {/* Tech Tags */}
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/[0.08] bg-white/[0.035] px-2.5 py-1 font-mono text-[10px] text-white/55"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Toggle Button */}
        <div className="mt-5 flex items-center justify-between">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1.5 font-mono text-xs text-lime-400 hover:text-lime-300 cursor-pointer transition-colors"
          >
            <span>{expanded ? '▲ COLLAPSE SPEC' : '▼ ARCHITECTURE SPEC'}</span>
          </button>
        </div>

        {/* Hover Line Animation */}
        <div className="mt-5 h-[1px] w-full bg-white/10 relative overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-0 bg-lime-400 transition-all duration-700 group-hover:w-full" />
        </div>
      </div>
    </motion.div>
  )
}

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  return (
    <section id="projects" className="relative overflow-hidden bg-[#080e10] py-24 md:py-32 border-t border-white/10">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-lime-400/[0.035] blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        
        {/* Section Header */}
        <Reveal>
          <div className="grid lg:grid-cols-[1fr_320px] gap-10 items-end mb-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[1px] bg-lime-400" />
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-lime-400">
                  PRODUCTION ARCHITECTURES / 02
                </span>
              </div>

              <h2 className="text-5xl md:text-7xl lg:text-[80px] font-bold tracking-[-0.06em] leading-[0.98] text-white">
                Featured
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-300 via-lime-400 to-emerald-500">
                  Architectures.
                </span>
              </h2>
            </div>

            <p className="font-sans text-sm leading-6 text-white/45">
              Production architectures across Google Cloud, Azure, Chronicle SIEM, and Kubernetes designed for zero-trust compliance, automated SRE, and cost optimization.
            </p>
          </div>
        </Reveal>

        {/* Category Filters */}
        <Reveal delay={0.1}>
          <div className="flex flex-wrap gap-2.5 mb-10">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-xl px-4 py-2.5 font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-lime-400 text-[#080e10] font-bold shadow-[0_0_15px_rgba(163,230,53,0.25)]'
                      : 'border border-white/10 bg-white/[0.03] text-white/55 hover:text-white hover:border-lime-400/40'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

export default Projects
