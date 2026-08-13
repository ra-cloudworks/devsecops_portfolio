import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

function PageReveal() {
  const overlayRef = useRef(null)
  const beltRefs = useRef([])

  useEffect(() => {
    const belts = beltRefs.current
    const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } })

    tl.fromTo(
      belts,
      { scaleY: 1, transformOrigin: 'top' },
      { scaleY: 0, duration: 0.8, stagger: 0.06, ease: 'power4.inOut' },
    )
      .to(
        overlayRef.current,
        { opacity: 0, duration: 0.3, pointerEvents: 'none' },
        '-=0.3',
      )

    return () => tl.kill()
  }, [])

  return (
    <div
      ref={overlayRef}
      className="pointer-events-none fixed inset-0 z-[100] flex flex-col"
    >
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          ref={(el) => { beltRefs.current[i] = el }}
          className="flex-1 bg-accent"
        />
      ))}
    </div>
  )
}

export default PageReveal
