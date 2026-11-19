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
        duration: 38,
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
            className="flex items-center px-6 font-mono text-xs uppercase tracking-wider text-white/50 whitespace-nowrap"
          >
            <span>{item}</span>
            <span className="ml-6 text-lime-400 text-xs">✳</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default Marquee
