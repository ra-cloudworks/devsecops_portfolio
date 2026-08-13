import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v))

function ScrollScrub() {
  const ref0 = useRef(null)
  const ref1 = useRef(null)
  const ref2 = useRef(null)

  useEffect(() => {
    const setOpacity = (ref, value) => {
      if (ref.current) ref.current.style.opacity = value
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: '.scroll-scrub-track',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        onUpdate: (self) => {
          const p = self.progress
          setOpacity(ref0, clamp(1 - Math.abs(p - 0.12) / 0.2))
          setOpacity(ref1, clamp(1 - Math.abs(p - 0.5) / 0.18))
          setOpacity(ref2, clamp((p - 0.82) / 0.15))
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="scroll-scrub-track relative h-[300vh]">
      <div className="sticky top-0 flex h-screen w-full items-center justify-center">
        <div className="pointer-events-none relative h-16 w-full max-w-lg px-6 text-center">
          <p
            ref={ref0}
            className="absolute inset-0 flex items-center justify-center font-mono text-sm md:text-base uppercase tracking-[0.2em] text-fog transition-opacity duration-200"
          >
            Raw signal, everywhere.
          </p>
          <p
            ref={ref1}
            className="absolute inset-0 flex items-center justify-center font-display text-xl md:text-2xl tracking-[0.2em] text-accent transition-opacity duration-200"
            style={{ opacity: 0 }}
          >
            Detected. Correlated. Understood.
          </p>
          <p
            ref={ref2}
            className="absolute inset-0 flex items-center justify-center font-display text-2xl md:text-3xl text-accent transition-opacity duration-200"
            style={{ opacity: 0 }}
          >
            Secured.
          </p>
        </div>

        <p className="pointer-events-none absolute left-6 top-24 md:left-8 md:top-28 font-mono text-xs uppercase tracking-[0.25em] text-accent">
          Scroll
        </p>
      </div>
    </section>
  )
}

export default ScrollScrub
