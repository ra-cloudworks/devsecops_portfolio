import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from './Reveal'
import BlurTextReveal from './BlurTextReveal'

const BEFORE_TICKETS = [
  { sev: 'P1', text: 'Prod outage — unassigned', age: '4h' },
  { sev: 'P2', text: 'SLA breached, no runbook', age: '11h' },
  { sev: 'P1', text: 'Alert storm, no correlation', age: '2h' },
  { sev: 'P3', text: 'Manual failover, tribal knowledge', age: '1d' },
  { sev: 'P2', text: 'Duplicate paging, on-call fatigue', age: '6h' },
]

const AFTER_METRICS = [
  { label: 'SLO attainment', value: '99.95%' },
  { label: 'MTTR', value: '−70%' },
  { label: 'Auto-remediated', value: '128' },
  { label: 'Open P1s', value: '0' },
]

const COMPARISON_ROWS = [
  { label: 'Incident response', before: 'Manual paging, 30min+', after: 'Automated alert → runbook → resolve' },
  { label: 'Observability', before: 'No dashboards, tribal knowledge', after: 'Unified SLO/SLI dashboards' },
  { label: 'Deployments', before: 'Manual, no rollback plan', after: 'CI/CD with auto rollback' },
  { label: 'Compliance', before: 'Spreadsheet tracking', after: 'Automated guardrails & reporting' },
  { label: 'Cost', before: '$X/month reactive spend', after: '70% reduction via automation' },
]

const TIMELINE_STEPS = [
  { step: '1', title: 'Audit', desc: 'Mapped 300+ data products, identified gaps' },
  { step: '2', title: 'Automate', desc: 'CI/CD pipelines, Terraform provisioning, runbooks' },
  { step: '3', title: 'Observe', desc: 'SLO dashboards, alerting, log correlation' },
  { step: '4', title: 'Secure', desc: 'Detection rules, automated incident response' },
]

const SeverityDot = ({ sev }) => {
  const colors = { P1: 'bg-red-500', P2: 'bg-amber-500', P3: 'bg-blue-500' }
  return <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${colors[sev] || 'bg-fog'}`} />
}

function BeforePanel() {
  return (
    <div className="absolute inset-0 h-full w-full overflow-hidden bg-[radial-gradient(circle_at_30%_20%,rgba(255,80,80,0.18),transparent_60%),linear-gradient(180deg,#1a0a0a,#141014)]">
      <div className="flex h-full w-full flex-col justify-center gap-5 px-8 py-10 md:px-16 lg:px-24">
        <span className="w-fit rounded-full border border-red-500/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-red-400/80 md:text-xs">
          Before
        </span>
        <h3 className="font-display text-2xl text-bone md:text-4xl max-w-lg">
          Manual, siloed operations.
        </h3>
        <div className="flex max-w-xl flex-col gap-2.5">
          {BEFORE_TICKETS.map((t, i) => (
            <div
              key={t.text}
              className="flex items-center gap-3 rounded-lg border border-red-500/20 bg-white/10 px-4 py-3 backdrop-blur-sm"
              style={{ transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 0.3}deg)` }}
            >
              <SeverityDot sev={t.sev} />
              <span className="font-mono text-[10px] text-red-400/80 md:text-xs">{t.sev}</span>
              <span className="truncate text-xs text-fog/80 md:text-sm">{t.text}</span>
              <span className="ml-auto shrink-0 font-mono text-[10px] text-fog/40">{t.age}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-fog/40 font-mono mt-2">
          ✦ 8 avg incidents/week · 4h+ MTTR
        </p>
      </div>
    </div>
  )
}

function AfterPanel() {
  return (
    <div className="absolute inset-0 h-full w-full overflow-hidden bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.18),transparent_60%),linear-gradient(180deg,#0f0a1a,#141014)]">
      <div className="flex h-full w-full flex-col justify-center gap-5 px-8 py-10 md:px-16 lg:px-24">
        <span className="w-fit rounded-full border border-accent/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-accent/80 md:text-xs">
          After
        </span>
        <h3 className="font-display text-2xl text-bone md:text-4xl max-w-lg">
          Automated, observable, secured.
        </h3>
        <div className="grid max-w-lg grid-cols-2 gap-3">
          {AFTER_METRICS.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-accent/20 bg-white/10 px-5 py-4 backdrop-blur-sm"
            >
              <p className="font-display text-2xl text-accent md:text-3xl">{m.value}</p>
              <p className="mt-1 text-[11px] text-fog/60 md:text-xs">{m.label}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-fog/40 font-mono mt-2">
          ✦ 0 P1s open · 70% cost reduction
        </p>
      </div>
    </div>
  )
}

function ComparisonTable() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-16 lg:px-24 bg-ink">
      <span className="w-fit rounded-full border border-accent/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-accent/80 mb-6">
        side by side
      </span>
      <h3 className="font-display text-2xl text-bone md:text-3xl mb-8">
        Before & after
      </h3>
      <div className="grid grid-cols-3 gap-px bg-line/30 rounded-xl overflow-hidden max-w-3xl text-sm">
        <div className="bg-panel p-3 md:p-4 font-mono text-[10px] uppercase tracking-wider text-fog/50" />
        <div className="bg-panel p-3 md:p-4 font-mono text-[10px] uppercase tracking-wider text-red-500/70">Before</div>
        <div className="bg-panel p-3 md:p-4 font-mono text-[10px] uppercase tracking-wider text-accent/70">After</div>
        {COMPARISON_ROWS.map((row) => (
          <div key={row.label} className="contents">
            <div className="bg-panel/60 p-3 md:p-4 font-display text-bone/80">{row.label}</div>
            <div className="bg-panel/60 p-3 md:p-4 text-fog/70 text-xs md:text-sm">{row.before}</div>
            <div className="bg-panel/60 p-3 md:p-4 text-accent text-xs md:text-sm">{row.after}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function TimelineSection() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-16 lg:px-24 bg-ink">
      <span className="w-fit rounded-full border border-accent/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-accent/80 mb-6">
        the approach
      </span>
      <h3 className="font-display text-2xl text-bone md:text-3xl mb-10">
        How the transformation happened
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl">
        {TIMELINE_STEPS.map((s) => (
          <div key={s.step} className="rounded-xl border border-line/30 bg-panel/50 p-5 backdrop-blur-sm">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-accent font-mono text-sm mb-3">
              {s.step}
            </span>
            <h4 className="font-display text-bone text-base mb-1">{s.title}</h4>
            <p className="text-xs text-fog/70">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function BeforeAfter() {
  const introRef = useRef(null)
  const trackRef = useRef(null)
  const stickyRef = useRef(null)

  const { scrollYProgress: introProgress } = useScroll({
    target: introRef,
    offset: ['start end', 'end start'],
  })
  const introScale = useTransform(introProgress, [0, 0.3, 0.7, 1], [0.85, 1, 1, 0.85])

  const { scrollYProgress: revealProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end start'],
  })

  const afterX = useTransform(revealProgress, [0, 0.35], ['100%', '0%'])
  const innerX = useTransform(revealProgress, [0, 0.35], ['-100%', '0%'])
  const dividerOpacity = useTransform(revealProgress, [0, 0.05, 0.3, 0.35], [0, 1, 1, 0])

  const comparisonOpacity = useTransform(revealProgress, [0.3, 0.45, 0.6, 0.65], [0, 1, 1, 0])
  const comparisonScale = useTransform(revealProgress, [0.3, 0.45], [0.9, 1])

  const timelineOpacity = useTransform(revealProgress, [0.6, 0.75, 1], [0, 1, 1])
  const timelineScale = useTransform(revealProgress, [0.6, 0.75], [0.9, 1])

  return (
    <>
      <motion.section
        ref={introRef}
        style={{ scale: introScale }}
        className="flex min-h-[70vh] flex-col items-center justify-center border-t border-line/50 px-6 text-center"
      >
        <Reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-accent">Impact</p>
          <h2 className="max-w-2xl font-display text-3xl leading-tight text-bone md:text-5xl">
            <BlurTextReveal text="Scroll to see the transformation." />
          </h2>
          <p className="mx-auto mt-5 max-w-md text-fog/70">
            The same platform, before and after automation, observability, and
            detection engineering took over.
          </p>
        </Reveal>
      </motion.section>

      <section ref={trackRef} className="relative h-[500vh]">
        <div
          ref={stickyRef}
          className="sticky top-0 h-screen w-full overflow-hidden"
        >
          <BeforePanel />

          <motion.div
            className="absolute inset-0 h-full w-full overflow-hidden"
            style={{ x: afterX }}
          >
            <motion.div
              className="absolute inset-0 h-full w-full"
              style={{ x: innerX }}
            >
              <AfterPanel />
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute top-0 bottom-0 w-px z-10 pointer-events-none"
            style={{
              left: '50%',
              opacity: dividerOpacity,
              background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.7), transparent)',
              boxShadow: '0 0 24px rgba(255,255,255,0.3)',
            }}
          >
            <div className="absolute top-1/3 -translate-x-1/2 -left-2.5 flex h-6 w-6 items-center justify-center rounded-full border border-accent/50 bg-ink/90 backdrop-blur-sm">
              <span className="text-accent text-[10px] font-mono">↔</span>
            </div>
          </motion.div>

          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
            style={{ opacity: dividerOpacity }}
          >
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-fog/40">
              <span>Before</span>
              <span className="w-16 h-px bg-gradient-to-r from-fog/0 via-fog/30 to-fog/0" />
              <span>After</span>
            </div>
          </motion.div>

          <motion.div style={{ opacity: comparisonOpacity, scale: comparisonScale }} className="absolute inset-0 z-20">
            <ComparisonTable />
          </motion.div>

          <motion.div style={{ opacity: timelineOpacity, scale: timelineScale }} className="absolute inset-0 z-20">
            <TimelineSection />
          </motion.div>

          <div className="absolute right-6 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-4">
            {['reveal', 'compare', 'timeline'].map((label, i) => {
              return (
                <div key={label} className="flex items-center gap-2">
                  <motion.div
                    className="h-1.5 rounded-full bg-accent/30"
                    style={{
                      width: 4,
                      backgroundColor: i === 0
                        ? 'rgba(255,255,255,0.3)'
                        : undefined,
                    }}
                  />
                  <span className="text-[8px] font-mono uppercase tracking-widest text-fog/30">{label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}

export default BeforeAfter
