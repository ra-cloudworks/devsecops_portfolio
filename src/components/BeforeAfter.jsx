import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Reveal from './Reveal'

const BEFORE_INCIDENTS = [
  { sev: 'P1', text: 'Prod outage — unassigned for 45 mins', age: '4h MTTR' },
  { sev: 'P2', text: 'SLA breached, no automation runbook', age: '11h' },
  { sev: 'P1', text: 'Alert storm — 5,000 unparsed syslogs', age: '2h' },
  { sev: 'P3', text: 'Manual failover, tribal knowledge dependency', age: '1d' },
  { sev: 'P2', text: 'On-call fatigue & duplicate pager alerts', age: '6h' },
]

const AFTER_METRICS = [
  { label: 'SLO Attainment', value: '99.95%', desc: 'Across 300+ GCP data products' },
  { label: 'MTTR Reduction', value: '−75%', desc: 'From 4h down to <15 mins' },
  { label: 'Auto-Remediated', value: '128', desc: 'Common failure modes healed' },
  { label: 'Open Critical P1s', value: '0', desc: 'Real-time SOAR playbooks' },
]

const COMPARISON_ROWS = [
  {
    area: 'Incident Response & Triage',
    before: 'Manual paging, no log correlation, 4h+ MTTR',
    after: 'Automated alert → UDM parsing → YARA-L rule → SOAR playbook (<15m)',
  },
  {
    area: 'Observability & Monitoring',
    before: 'Scattered logs, blind spots, reactive escalations',
    after: 'Unified SLO/SLI dashboards in React, FastAPI & Power BI',
  },
  {
    area: 'Infrastructure Provisioning',
    before: 'Manual click-ops, configuration drift, security holes',
    after: 'Terraform IaC with OPA Policy-as-Code & automated rollback',
  },
  {
    area: 'Vulnerability Management',
    before: 'Quarterly spreadsheet audits, slow remediation',
    after: 'Automated CI/CD scanning (Trivy, Mend, Polaris) on every commit',
  },
  {
    area: 'Cloud Operational Spend',
    before: 'Reactive over-provisioning & abandoned resources',
    after: '70% cost reduction via automated Cloud Scheduler & idle sweeps',
  },
]

const ROADMAP_STEPS = [
  {
    num: '01',
    title: 'Audit & Discovery',
    desc: 'Mapped 300+ data products across GCP, Azure, and on-prem. Identified log blind spots, IAM privilege creep, and incident bottlenecks.',
  },
  {
    num: '02',
    title: 'IaC & Policy Gates',
    desc: 'Standardized all cloud infrastructure into modular Terraform. Embedded Trivy, OPA Gatekeeper, and automated CI/CD security gates.',
  },
  {
    num: '03',
    title: 'Observability Mesh',
    desc: 'Constructed central SLO portals using Python FastAPI, GKE, and React with correlated alerts and proactive burn-rate tracking.',
  },
  {
    num: '04',
    title: 'Detection & SOAR',
    desc: 'Engineered Google SecOps (Chronicle) ingestion, YARA-L rules mapped to MITRE ATT&CK, and self-healing runbook playbooks.',
  },
]

function BeforeAfter() {
  const [activeTab, setActiveTab] = useState('interactive')
  const [sliderPosition, setSliderPosition] = useState(50)

  return (
    <section id="impact" className="relative overflow-hidden bg-[#080e10] py-24 md:py-32 border-t border-white/10">
      {/* Background decoration */}
      <div className="absolute top-10 right-0 w-[500px] h-[500px] bg-lime-400/[0.03] blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        
        {/* Section Header */}
        <Reveal>
          <div className="grid lg:grid-cols-[1fr_320px] gap-10 items-end mb-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[1px] bg-lime-400" />
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-lime-400">
                  OPERATIONAL TRANSFORMATION / 05
                </span>
              </div>

              <h2 className="text-5xl md:text-7xl lg:text-[80px] font-bold tracking-[-0.06em] leading-[0.98] text-white">
                Before &amp;
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-300 via-lime-400 to-emerald-500">
                  After Metrics.
                </span>
              </h2>
            </div>

            <p className="font-sans text-sm leading-6 text-white/45">
              Empirical reliability improvements, cost reduction, and security posture changes before and after modernization.
            </p>
          </div>
        </Reveal>

        {/* Tab Controls */}
        <Reveal delay={0.1}>
          <div className="flex justify-start mb-10">
            <div className="inline-flex rounded-xl border border-white/10 bg-[#101819] p-1.5 gap-2">
              {[
                { id: 'interactive', label: 'INTERACTIVE SLIDER' },
                { id: 'matrix', label: 'SIDE-BY-SIDE MATRIX' },
                { id: 'roadmap', label: '4-STAGE ROADMAP' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-lg px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-lime-400 text-[#080e10] font-bold shadow-[0_0_15px_rgba(163,230,53,0.25)]'
                      : 'text-white/50 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Content based on Active Tab */}
        <AnimatePresence mode="wait">
          {activeTab === 'interactive' && (
            <motion.div
              key="interactive"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Cards Grid */}
              <div className="grid md:grid-cols-2 gap-8 items-stretch">
                {/* BEFORE CARD */}
                <div className="group relative rounded-2xl border border-red-500/25 bg-[#140e10] p-7 transition-all flex flex-col justify-between overflow-hidden">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-red-400 font-bold">
                        LEGACY ARCHITECTURE
                      </span>
                      <span className="font-mono text-xs text-red-400 font-bold">4h+ MTTR</span>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">
                      Manual, siloed operations.
                    </h3>
                    <p className="text-xs text-white/40 mb-6 font-mono">
                      Fragmented logs, high alert noise, and tribal knowledge failovers.
                    </p>

                    <div className="space-y-2.5">
                      {BEFORE_INCIDENTS.map((inc) => (
                        <div
                          key={inc.text}
                          className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3"
                        >
                          <span
                            className={`h-2 w-2 rounded-full shrink-0 ${
                              inc.sev === 'P1' ? 'bg-red-500' : inc.sev === 'P2' ? 'bg-amber-500' : 'bg-blue-400'
                            }`}
                          />
                          <span className="font-mono text-xs text-red-400 font-bold">{inc.sev}</span>
                          <span className="truncate text-xs md:text-sm text-white/80 font-sans">{inc.text}</span>
                          <span className="ml-auto shrink-0 font-mono text-[10px] text-white/40">{inc.age}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-red-500/20 flex justify-between items-center text-xs font-mono text-white/50">
                    <span>INCIDENTS / WEEK: 8+</span>
                    <span className="text-red-400 font-semibold">HIGH COST DRIFT</span>
                  </div>
                </div>

                {/* AFTER CARD */}
                <div className="group relative rounded-2xl border border-lime-400/40 bg-[#101a1b] p-7 transition-all flex flex-col justify-between shadow-[0_0_30px_rgba(163,230,53,0.06)] overflow-hidden">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="rounded-lg border border-lime-400/30 bg-lime-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-lime-300 font-bold">
                        AUTOMATED SEC_OPS
                      </span>
                      <span className="font-mono text-xs text-lime-300 font-bold">&lt;15m MTTR</span>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">
                      Observable &amp; self-healing.
                    </h3>
                    <p className="text-xs text-white/40 mb-6 font-mono">
                      Zero-trust guardrails, unified Chronicle SIEM, and automated playbooks.
                    </p>

                    <div className="grid grid-cols-2 gap-3.5">
                      {AFTER_METRICS.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-lime-400/20 bg-lime-400/[0.04] p-4"
                        >
                          <p className="text-3xl font-extrabold text-lime-300 font-display">{m.value}</p>
                          <p className="mt-1 text-xs font-semibold text-white font-sans">{m.label}</p>
                          <p className="mt-0.5 text-[10px] text-white/40 font-mono">{m.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-lime-400/20 flex justify-between items-center text-xs font-mono text-white/50">
                    <span className="text-lime-300 font-semibold">✓ 0 OPEN P1s</span>
                    <span className="text-lime-300 font-semibold">✓ 70% COST CUT</span>
                  </div>
                </div>
              </div>

              {/* Interactive Transformation Slider */}
              <div className="rounded-2xl border border-white/10 bg-[#101819] p-6">
                <div className="flex justify-between items-center mb-3 text-xs font-mono">
                  <span className="text-red-400 font-semibold">0% — MANUAL LEGACY</span>
                  <span className="text-lime-300 font-bold">{sliderPosition}% TRANSFORMATION PROGRESS</span>
                  <span className="text-lime-400 font-semibold">100% — AUTONOMOUS DEVSECOPS</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  className="w-full accent-lime-400 h-2 bg-white/10 rounded-lg cursor-pointer"
                />
                <div className="mt-3 text-xs text-white/50 font-sans">
                  <p>
                    {sliderPosition < 50
                      ? 'Legacy Phase: High incident noise, manual remediation steps, fragmented logs.'
                      : 'Modern Phase: CI/CD security gates, normalized UDM SIEM alerts, automated runbooks, and 99.95% SLO.'}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'matrix' && (
            <motion.div
              key="matrix"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl border border-white/10 bg-[#101819] overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 border-b border-white/10 bg-[#101a1b] p-4 font-mono text-xs uppercase tracking-wider text-white/50">
                <div className="md:col-span-3 font-bold text-white">OPERATIONAL AREA</div>
                <div className="md:col-span-4 text-red-400 font-semibold">LEGACY / BEFORE</div>
                <div className="md:col-span-5 text-lime-400 font-semibold">AUTOMATED / AFTER</div>
              </div>

              <div className="divide-y divide-white/10">
                {COMPARISON_ROWS.map((row) => (
                  <div key={row.area} className="grid grid-cols-1 md:grid-cols-12 p-5 gap-3 text-xs md:text-sm items-center">
                    <div className="md:col-span-3 font-display font-bold text-white">{row.area}</div>
                    <div className="md:col-span-4 text-white/50 flex items-start gap-2 font-sans">
                      <span className="text-red-400 font-bold">✕</span>
                      <span>{row.before}</span>
                    </div>
                    <div className="md:col-span-5 text-lime-300 flex items-start gap-2 font-medium font-sans">
                      <span className="text-lime-400 font-bold">✓</span>
                      <span>{row.after}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'roadmap' && (
            <motion.div
              key="roadmap"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
            >
              {ROADMAP_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="group relative rounded-2xl border border-white/[0.09] bg-[#101819] p-6 flex flex-col justify-between hover:border-lime-400/40 hover:-translate-y-1 transition-all"
                >
                  <div>
                    <span className="font-mono text-xs px-3 py-1 rounded-lg border border-lime-400/30 bg-lime-400/10 text-lime-300 inline-block mb-4 font-bold">
                      STAGE {step.num}
                    </span>
                    <h4 className="text-lg font-bold text-white mb-3 tracking-tight group-hover:text-lime-200 transition-colors">{step.title}</h4>
                    <p className="text-xs text-white/50 leading-relaxed font-sans">{step.desc}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[11px] text-lime-400 font-bold">
                    <span>COMPLETE</span>
                    <span>✓</span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  )
}

export default BeforeAfter
