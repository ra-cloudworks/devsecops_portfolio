import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LINKS = [
  { href: '#top', label: 'OVERVIEW', code: '00' },
  { href: '#terminal', label: 'CONSOLE', code: '01' },
  { href: '#projects', label: 'PROJECTS', code: '02' },
  { href: '#work', label: 'TIMELINE', code: '03' },
  { href: '#skills', label: 'EXPERTISE', code: '04' },
  { href: '#impact', label: 'METRICS', code: '05' },
  { href: '#about', label: 'ABOUT', code: '06' },
  { href: '#contact', label: 'CONTACT', code: '07' },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const sections = LINKS.map((l) => l.href.slice(1))
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) {
          setActive(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080e10]/90 backdrop-blur-xl border-b border-white/[0.08] py-3.5 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10">
        {/* Brand Logo */}
        <a
          href="#top"
          className="group flex items-center gap-3 text-white tracking-tight"
        >
          <div className="h-8 w-8 rounded-lg border border-white/10 bg-white/[0.04] flex items-center justify-center font-mono text-xs font-bold text-lime-400 group-hover:border-lime-400/50 transition-colors">
            RA
          </div>
          <div>
            <div className="font-display text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
              <span>Rogith Annamalai</span>
              <span className="h-1.5 w-1.5 rounded-full bg-lime-400 animate-pulse" />
            </div>
            <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-white/40">
              DevSecOps &amp; SRE
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-1 bg-[#101819]/80 border border-white/[0.08] rounded-xl p-1 backdrop-blur-md">
          {LINKS.map((l) => {
            const isActive = active === l.href.slice(1)
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-[11px] tracking-wider transition-all duration-200 ${
                    isActive
                      ? 'bg-white/[0.08] text-lime-300 border border-lime-400/30 font-semibold'
                      : 'text-white/50 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="text-[9px] text-lime-400/50">{l.code}</span>
                  <span>{l.label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-lime-400/40 bg-lime-400/10 px-4 py-2 font-mono text-xs font-semibold text-lime-300 hover:bg-lime-400 hover:text-[#080e10] transition-all duration-300 shadow-[0_0_15px_rgba(163,230,53,0.15)]"
          >
            <span>DISPATCH MESSAGE</span>
            <span className="text-xs">↗</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white hover:border-lime-400/40 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden border-b border-white/10 bg-[#101819] px-6 py-6"
          >
            <ul className="space-y-2">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-2 font-mono text-xs uppercase tracking-wider text-white/70 hover:text-lime-300 border-b border-white/[0.04]"
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-lime-400/50">{l.code}</span>
                      <span>{l.label}</span>
                    </span>
                    <span className="text-lime-400 text-xs">↗</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="font-mono text-[10px] text-white/40">CHENNAI · STOCKHOLM</span>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-lime-400 px-4 py-2 font-mono text-xs font-bold text-[#080e10]"
              >
                CONTACT NOW
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
