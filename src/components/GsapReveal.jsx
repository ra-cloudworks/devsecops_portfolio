import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

const VARIANTS = {
  fade: { from: { opacity: 0, y: 40 }, to: { opacity: 1, y: 0 } },
  blur: { from: { opacity: 0, filter: 'blur(12px)', y: 30 }, to: { opacity: 1, filter: 'blur(0px)', y: 0 } },
  scale: { from: { opacity: 0, scale: 0.85, y: 20 }, to: { opacity: 1, scale: 1, y: 0 } },
  slideUp: { from: { opacity: 0, y: 80 }, to: { opacity: 1, y: 0 } },
  slideDown: { from: { opacity: 0, y: -80 }, to: { opacity: 1, y: 0 } },
  clip: { from: { clipPath: 'inset(0 100% 0 0)' }, to: { clipPath: 'inset(0 0% 0 0)' } },
  skew: { from: { opacity: 0, skewX: 15, y: 40 }, to: { opacity: 1, skewX: 0, y: 0 } },
}

function GsapReveal({
  children,
  className = '',
  as = 'div',
  variant = 'fade',
  delay = 0,
  duration = 0.9,
  scrub = false,
  start = 'top 85%',
  end = 'bottom 20%',
  once = true,
  stagger = 0,
}) {
  const ref = useRef(null)
  const Tag = as

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const config = VARIANTS[variant] || VARIANTS.fade
    const ctx = gsap.context(() => {
      if (scrub) {
        gsap.fromTo(
          el,
          { ...config.from },
          {
            ...config.to,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start,
              end,
              scrub: 0.5,
            },
          },
        )
      } else {
        gsap.fromTo(
          el,
          { ...config.from },
          {
            ...config.to,
            duration,
            delay,
            ease: 'power3.out',
            stagger,
            scrollTrigger: {
              trigger: el,
              start,
              toggleActions: once ? 'play none none none' : 'play none none reverse',
            },
          },
        )
      }
    })

    return () => ctx.revert()
  }, [variant, delay, duration, scrub, start, end, once, stagger])

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}

function GsapTextScramble({ text, className = '', as = 'span', delay = 0 }) {
  const ref = useRef(null)
  const Tag = as

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const chars = '!<>-_\\/[]{}—=+*^?#________'
    const original = el.textContent

    const scramble = (progress) => {
      if (!el) return
      let output = ''
      for (let i = 0; i < original.length; i++) {
        if (i < Math.floor(progress * original.length)) {
          output += original[i]
        } else if (i === Math.floor(progress * original.length)) {
          const rand = Math.random()
          output += rand > 0.5 ? original[i] : chars[Math.floor(Math.random() * chars.length)]
        } else {
          output += chars[Math.floor(Math.random() * chars.length)]
        }
      }
      el.textContent = output
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, filter: 'blur(8px)' },
        {
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.2,
          delay,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          onUpdate: function () {
            const progress = this.progress()
            scramble(progress)
          },
          onComplete: () => { if (el) el.textContent = original },
        },
      )
    })

    return () => ctx.revert()
  }, [text, delay])

  return <Tag ref={ref} className={className}>{text}</Tag>
}

export { GsapReveal, GsapTextScramble }
export default GsapReveal
