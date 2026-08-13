import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from './Reveal'
import BlurTextReveal from './BlurTextReveal'

const SERVICES = [
  'DevSecOps Audit & Automation',
  'Cloud Infrastructure (GCP / Azure)',
  'SIEM & Detection Engineering',
  'SRE, Observability & SLOs',
  'Consulting / General Inquiry',
]

const QUICK_LINKS = [
  { href: '#top', label: 'Home' },
  { href: '#work', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

function Contact() {
  const ref = useRef(null)
  const [copied, setCopied] = useState(false)
  const [selectedService, setSelectedService] = useState('DevSecOps Audit & Automation')
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [time, setTime] = useState('')

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.5, 1, 1, 0.5])

  // Live IST Clock
  useEffect(() => {
    const updateTime = () => {
      const options = { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }
      setTime(new Intl.DateTimeFormat('en-US', options).format(new Date()))
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  const copyEmail = () => {
    navigator.clipboard.writeText('rogithannamalai27@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formState.name || !formState.email || !formState.message) return
    setSubmitted(true)
    setTimeout(() => {
      const mailtoUrl = `mailto:rogithannamalai27@gmail.com?subject=${encodeURIComponent(`[${selectedService}] Contact from ${formState.name}`)}&body=${encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\nService: ${selectedService}\n\nMessage:\n${formState.message}`)}`
      window.location.href = mailtoUrl
    }, 800)
  }

  return (
    <motion.footer ref={ref} id="contact" className="border-t border-line/40 bg-black relative overflow-hidden" style={{ opacity }}>
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-20 md:py-28 relative z-10">
        
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-line/30">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent mb-3 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                Contact &amp; Collaboration
              </p>
              <h2 className="font-display font-medium text-3xl md:text-5xl text-bone tracking-tight">
                <BlurTextReveal text="Let's build something secure." />
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-2 font-mono text-xs text-accent">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                Available for New Roles &amp; Projects
              </span>
            </div>
          </div>
        </Reveal>

        {/* Main Grid: Form (Left) & Detailed Info Cards (Right) */}
        <div className="grid lg:grid-cols-12 gap-12 pt-12 items-start">
          
          {/* Left Column: Interactive Contact Form */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-2xl border border-line/50 bg-panel/40 p-6 md:p-8 backdrop-blur-md">
              <h3 className="font-display text-2xl text-bone mb-2">Send a Message</h3>
              <p className="text-xs text-fog/60 font-mono mb-6">Select a topic and fill out the details below.</p>

              {/* Service Selection Pills */}
              <div className="mb-6">
                <label className="block text-xs font-mono uppercase tracking-wider text-fog/50 mb-3">Topic / Interest</label>
                <div className="flex flex-wrap gap-2">
                  {SERVICES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedService(s)}
                      className={`text-xs font-mono px-3 py-1.5 rounded-lg border transition-all ${
                        selectedService === s
                          ? 'border-accent bg-accent text-black font-semibold'
                          : 'border-line/60 bg-black/40 text-fog/70 hover:border-accent/50 hover:text-bone'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {submitted ? (
                <div className="rounded-xl border border-accent/40 bg-accent/10 p-6 text-center">
                  <div className="h-10 w-10 rounded-full bg-accent/20 text-accent flex items-center justify-center mx-auto mb-3 font-mono text-lg font-bold">✓</div>
                  <h4 className="font-display text-xl text-bone mb-1">Thank you!</h4>
                  <p className="text-xs text-fog/70 font-mono">Opening your mail client... If it doesn't open automatically, email directly to <span className="text-accent">rogithannamalai27@gmail.com</span>.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs font-mono text-accent underline hover:opacity-80"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-fog/50 mb-1.5">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full rounded-xl border border-line/60 bg-black/50 px-4 py-3 text-sm text-bone placeholder-fog/30 focus:border-accent focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-fog/50 mb-1.5">Your Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full rounded-xl border border-line/60 bg-black/50 px-4 py-3 text-sm text-bone placeholder-fog/30 focus:border-accent focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-fog/50 mb-1.5">Message *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Describe your project, cloud setup, or security requirement..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full rounded-xl border border-line/60 bg-black/50 px-4 py-3 text-sm text-bone placeholder-fog/30 focus:border-accent focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[11px] font-mono text-fog/40">⚡ Direct response within 24h</span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black hover:opacity-90 transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(255,255,255,0.4)]"
                    >
                      Send Message →
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          {/* Right Column: Detailed Contact Cards & Info */}
          <Reveal className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Box */}
            <div className="rounded-2xl border border-line/50 bg-panel/40 p-6 backdrop-blur-md">
              <h4 className="font-display text-lg text-bone mb-4">Direct Communication</h4>
              
              <div className="space-y-4 text-sm font-mono">
                {/* Email */}
                <div className="flex items-center justify-between p-3 rounded-xl border border-line/30 bg-black/40">
                  <div className="overflow-hidden mr-2">
                    <p className="text-[10px] text-fog/40 uppercase tracking-wider">Email</p>
                    <p className="text-xs text-bone truncate font-semibold">rogithannamalai27@gmail.com</p>
                  </div>
                  <button
                    onClick={copyEmail}
                    className="shrink-0 rounded-lg border border-line/60 bg-white/5 px-3 py-1.5 text-xs text-bone hover:border-accent hover:text-accent transition-colors"
                  >
                    {copied ? '✓ Copied' : 'Copy'}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between p-3 rounded-xl border border-line/30 bg-black/40">
                  <div>
                    <p className="text-[10px] text-fog/40 uppercase tracking-wider">Phone</p>
                    <p className="text-xs text-bone font-semibold">+91 8072788121</p>
                  </div>
                  <a
                    href="tel:+918072788121"
                    className="shrink-0 rounded-lg border border-line/60 bg-white/5 px-3 py-1.5 text-xs text-bone hover:border-accent hover:text-accent transition-colors"
                  >
                    Call
                  </a>
                </div>

                {/* LinkedIn */}
                <div className="flex items-center justify-between p-3 rounded-xl border border-line/30 bg-black/40">
                  <div>
                    <p className="text-[10px] text-fog/40 uppercase tracking-wider">LinkedIn</p>
                    <p className="text-xs text-bone font-semibold">in/rogith-annamalai</p>
                  </div>
                  <a
                    href="https://linkedin.com/in/rogith-annamalai"
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 rounded-lg border border-line/60 bg-white/5 px-3 py-1.5 text-xs text-bone hover:border-accent hover:text-accent transition-colors"
                  >
                    Visit ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Location & Local Time Widget */}
            <div className="rounded-2xl border border-line/50 bg-panel/40 p-6 backdrop-blur-md">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-fog/50">Location &amp; Timezone</span>
                <span className="text-xs font-mono text-accent">{time || 'IST'}</span>
              </div>
              <p className="text-sm font-display text-bone font-medium">Chennai, Tamil Nadu, India</p>
              <p className="text-xs font-mono text-fog/50 mt-1">UTC +05:30 (Indian Standard Time)</p>
            </div>

            {/* Key Expertise Tags */}
            <div className="rounded-2xl border border-line/50 bg-panel/40 p-6 backdrop-blur-md">
              <span className="text-xs font-mono uppercase tracking-wider text-fog/50 block mb-3">Primary Focus Areas</span>
              <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                {['DevSecOps Pipeline', 'GCP & Azure Security', 'Kubernetes Hardening', 'SIEM / SOAR', 'Terraform IaC', 'SLOs & SRE'].map((tag) => (
                  <span key={tag} className="rounded-md border border-line/60 bg-black/50 px-2.5 py-1 text-fog/80">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

          </Reveal>

        </div>

      </div>

      {/* Bottom Footer Bar */}
      <div className="border-t border-line/30 bg-black/80">
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <span className="font-display text-sm text-bone font-medium">
              © {new Date().getFullYear()} Rogith Annamalai
            </span>
            <span className="hidden md:inline text-fog/20">|</span>
            <span className="text-xs font-mono text-fog/40">
              Senior DevSecOps Engineer · Security by Design
            </span>
          </div>

          <div className="flex items-center gap-6">
            <ul className="flex items-center gap-6">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-xs font-mono text-fog/50 hover:text-accent transition-colors uppercase tracking-wider"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#top"
              className="h-8 w-8 rounded-full border border-line/60 bg-panel/60 text-bone hover:border-accent hover:text-accent flex items-center justify-center text-xs transition-colors"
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
