import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from './Reveal'

const SERVICES = [
  'DevSecOps Audit & CI/CD Pipeline',
  'Google SecOps (Chronicle) SIEM / SOAR',
  'Cloud Infrastructure (GCP / Azure)',
  'Kubernetes Hardening & Platform SRE',
  'Consulting / Full-Time Roles',
]

const QUICK_LINKS = [
  { href: '#top', label: 'OVERVIEW' },
  { href: '#terminal', label: 'CONSOLE' },
  { href: '#projects', label: 'PROJECTS' },
  { href: '#work', label: 'EXPERIENCE' },
  { href: '#skills', label: 'SKILLS' },
  { href: '#impact', label: 'TRANSFORMATION' },
  { href: '#about', label: 'ABOUT' },
]

function Contact() {
  const ref = useRef(null)
  const [copied, setCopied] = useState(false)
  const [selectedService, setSelectedService] = useState('DevSecOps Audit & CI/CD Pipeline')
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [time, setTime] = useState('')

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.7, 1, 1, 0.7])

  // Live IST Clock
  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }
      setTime(new Intl.DateTimeFormat('en-US', options).format(new Date()))
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  const copyEmail = () => {
    navigator.clipboard.writeText('rogithannamalai27@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formState.name || !formState.email || !formState.message) return
    setSubmitted(true)
    setTimeout(() => {
      const mailtoUrl = `mailto:rogithannamalai27@gmail.com?subject=${encodeURIComponent(
        `[${selectedService}] Contact from ${formState.name}`
      )}&body=${encodeURIComponent(
        `Name: ${formState.name}\nEmail: ${formState.email}\nTopic: ${selectedService}\n\nMessage:\n${formState.message}`
      )}`
      window.location.href = mailtoUrl
    }, 700)
  }

  return (
    <motion.footer
      ref={ref}
      id="contact"
      className="relative overflow-hidden bg-[#080e10] border-t border-white/10"
      style={{ opacity }}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-lime-400/[0.035] blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28 relative z-10">
        
        {/* Section Header */}
        <Reveal>
          <div className="grid lg:grid-cols-[1fr_320px] gap-10 items-end pb-14 border-b border-white/10">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[1px] bg-lime-400" />
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-lime-400">
                  COLLABORATION &amp; CONTACT / 08
                </span>
              </div>

              <h2 className="text-4xl md:text-6xl lg:text-[70px] font-bold tracking-[-0.06em] leading-[0.98] text-white">
                Let's build
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-300 via-lime-400 to-emerald-500">
                  something resilient.
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2.5 rounded-xl border border-lime-400/30 bg-lime-400/10 px-4 py-2.5 font-mono text-xs font-semibold text-lime-300">
                <span className="h-2 w-2 rounded-full bg-lime-400 animate-ping" />
                AVAILABLE FOR SENIOR ROLES
              </span>
            </div>
          </div>
        </Reveal>

        {/* Main Grid: Form (Left) & Info Cards (Right) */}
        <div className="grid lg:grid-cols-12 gap-8 pt-12 items-start">
          
          {/* Left Column: Form */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.09] bg-[#101819] p-7 md:p-8">
              <h3 className="font-display font-bold text-2xl text-white mb-1.5 tracking-tight">Direct Message Dispatch</h3>
              <p className="text-xs text-white/40 font-mono mb-6">Select an operational requirement and detail your requirements.</p>

              {/* Topic Pills */}
              <div className="mb-6">
                <label className="block text-xs font-mono uppercase tracking-wider text-white/50 mb-3 font-semibold">
                  TOPIC / ENGAGEMENT AREA
                </label>
                <div className="flex flex-wrap gap-2">
                  {SERVICES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedService(s)}
                      className={`text-xs font-mono px-3.5 py-1.5 rounded-lg border transition-all cursor-pointer ${
                        selectedService === s
                          ? 'border-lime-400 bg-lime-400 text-[#080e10] font-bold'
                          : 'border-white/10 bg-white/[0.03] text-white/55 hover:text-white hover:border-lime-400/40'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {submitted ? (
                <div className="rounded-xl border border-lime-400/30 bg-lime-400/10 p-6 text-center">
                  <div className="h-10 w-10 rounded-full bg-lime-400 text-[#080e10] flex items-center justify-center mx-auto mb-3 font-mono text-base font-bold">
                    ✓
                  </div>
                  <h4 className="font-display font-bold text-xl text-white mb-1">Message Prepared</h4>
                  <p className="text-xs text-white/60 font-sans">
                    Opening your mail client... If not opened automatically, reach out directly at{' '}
                    <span className="text-lime-300 font-semibold font-mono">rogithannamalai27@gmail.com</span>.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs font-mono text-lime-400 underline hover:opacity-80 cursor-pointer font-semibold"
                  >
                    SEND ANOTHER MESSAGE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-white/40 mb-1.5">
                        YOUR NAME *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Morgan"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/20 focus:border-lime-400 focus:bg-white/[0.06] outline-none transition-colors font-sans"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-white/40 mb-1.5">
                        YOUR EMAIL *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="alex@company.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/20 focus:border-lime-400 focus:bg-white/[0.06] outline-none transition-colors font-sans"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-white/40 mb-1.5">
                      MESSAGE / ARCHITECTURE SCOPE *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Describe your cloud setup, security requirement, or role opportunity..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/20 focus:border-lime-400 focus:bg-white/[0.06] outline-none transition-colors resize-none font-sans"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs font-mono text-white/40">⚡ RESPONSE &lt;24H</span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2.5 rounded-xl bg-lime-400 px-6 py-3.5 font-mono text-xs font-bold text-[#080e10] hover:bg-lime-300 transition-all duration-200 shadow-[0_0_20px_rgba(163,230,53,0.3)] cursor-pointer"
                    >
                      <span>TRANSMIT MESSAGE</span>
                      <span>↗</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          {/* Right Column: Detailed Contact Cards & Info */}
          <Reveal className="lg:col-span-5 space-y-4">
            
            {/* Quick Contact Box */}
            <div className="rounded-2xl border border-white/[0.09] bg-[#101819] p-6">
              <h4 className="font-display font-bold text-lg text-white mb-4 tracking-tight">Direct Channels</h4>
              
              <div className="space-y-3 text-sm font-sans">
                {/* Email */}
                <div className="flex items-center justify-between p-3.5 rounded-xl border border-white/10 bg-white/[0.03]">
                  <div className="overflow-hidden mr-2">
                    <p className="text-[10px] font-mono text-white/40 uppercase tracking-wider">Email</p>
                    <p className="text-xs font-mono text-white truncate font-medium mt-0.5">rogithannamalai27@gmail.com</p>
                  </div>
                  <button
                    onClick={copyEmail}
                    className="shrink-0 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/70 hover:text-lime-300 hover:border-lime-400/40 transition-colors cursor-pointer font-mono"
                  >
                    {copied ? '✓ COPIED' : 'COPY'}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between p-3.5 rounded-xl border border-white/10 bg-white/[0.03]">
                  <div>
                    <p className="text-[10px] font-mono text-white/40 uppercase tracking-wider">Phone</p>
                    <p className="text-xs font-mono text-white font-medium mt-0.5">+91 8072788121</p>
                  </div>
                  <a
                    href="tel:+918072788121"
                    className="shrink-0 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/70 hover:text-lime-300 hover:border-lime-400/40 transition-colors font-mono"
                  >
                    CALL
                  </a>
                </div>

                {/* LinkedIn */}
                <div className="flex items-center justify-between p-3.5 rounded-xl border border-white/10 bg-white/[0.03]">
                  <div>
                    <p className="text-[10px] font-mono text-white/40 uppercase tracking-wider">LinkedIn</p>
                    <p className="text-xs font-mono text-white font-medium mt-0.5">in/rogith-annamalai</p>
                  </div>
                  <a
                    href="https://linkedin.com/in/rogith-annamalai"
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/70 hover:text-lime-300 hover:border-lime-400/40 transition-colors font-mono"
                  >
                    VISIT ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Location & Timezone */}
            <div className="rounded-2xl border border-white/[0.09] bg-[#101819] p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-white/40">LOCATION &amp; LIVE TIME</span>
                <span className="text-xs font-mono text-lime-400 font-bold">{time || 'IST'}</span>
              </div>
              <p className="text-base font-display font-bold text-white tracking-tight">Chennai, Tamil Nadu, India</p>
              <p className="text-xs font-mono text-white/40 mt-1">UTC +05:30 · Open to Remote &amp; Global Opportunities</p>
            </div>

            {/* Core Domain Badges */}
            <div className="rounded-2xl border border-white/[0.09] bg-[#101819] p-6">
              <span className="text-xs font-mono uppercase tracking-wider text-white/40 block mb-3 font-semibold">
                CORE DOMAINS
              </span>
              <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                {[
                  'Google SecOps',
                  'Chronicle SIEM',
                  'MITRE ATT&CK',
                  'GCP Multi-Cloud',
                  'Azure Cloud',
                  'Terraform IaC',
                  'Kubernetes SRE',
                  'CI/CD DevSecOps',
                  'FastAPI & Python',
                  'SOAR Playbooks',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.035] px-2.5 py-1 text-white/60"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

          </Reveal>

        </div>

      </div>

      {/* Bottom Footer Bar */}
      <div className="border-t border-white/10 bg-[#060b0d]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-3 text-center md:text-left">
            <span className="font-display font-bold text-sm text-white">
              © {new Date().getFullYear()} Rogith Annamalai
            </span>
            <span className="hidden md:inline text-white/20">|</span>
            <span className="text-xs font-mono text-white/40">
              Senior DevSecOps &amp; SRE Engineer · Continuous Security &amp; Observability
            </span>
          </div>

          <div className="flex items-center gap-6">
            <ul className="hidden sm:flex items-center gap-4">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-xs font-mono text-white/40 hover:text-lime-300 transition-colors uppercase tracking-wider"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#top"
              className="h-8 w-8 rounded-lg border border-white/10 bg-white/[0.03] text-white hover:border-lime-400 hover:text-lime-400 flex items-center justify-center text-xs transition-colors cursor-pointer"
              title="Back to Top"
            >
              ↑
            </a>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}

export default Contact
