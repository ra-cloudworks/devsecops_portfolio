import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

function Marquee({ items, className = '' }) {
  const trackRef = useRef(null)

  useEffect(() => {
    const el = trackRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      const width = el.scrollWidth / 2
      gsap.to(el, {
        x: -width,
        duration: 35,
        ease: 'none',
        repeat: -1,
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div ref={trackRef} className="flex w-max">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex items-center px-6 font-display text-sm md:text-base uppercase tracking-wider text-fog whitespace-nowrap"
          >
            {item}
            <span className="ml-6 text-accent/60">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default Marquee
