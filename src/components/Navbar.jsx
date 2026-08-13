import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const LINKS = [
  { href: '#work', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const sections = LINKS.map(l => l.href.slice(1))
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 120) {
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
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-ink/80 backdrop-blur-xl border-b border-line/40 shadow-sm' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 md:px-8 py-4">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight text-bone group flex items-center gap-1">
          <span className="flex h-2 w-2 rounded-full bg-accent group-hover:shadow-[0_0_8px_rgba(255,255,255,0.6)] transition-shadow duration-300" />
          RA<span className="text-accent">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {LINKS.map((l) => {
            const isActive = active === l.href.slice(1)
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`relative px-4 py-2 text-xs uppercase tracking-wider transition-all duration-300 ${
                    isActive ? 'text-accent' : 'text-fog/50 hover:text-bone/80'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-accent/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{l.label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        <a
          href="#contact"
          className="rounded-full border border-accent/50 px-5 py-2 text-xs font-medium text-accent hover:bg-accent hover:text-white transition-all duration-300 hover:shadow-[0_4px_16px_-4px_rgba(255,255,255,0.4)]"
        >
          Let's talk
        </a>
      </nav>
    </motion.header>
  )
}

export default Navbar
