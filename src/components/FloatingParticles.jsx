import { useEffect, useRef } from 'react'

const SHAPES = ['circle', 'square', 'diamond', 'hex']

function seededRandom(seed) {
  let s = seed
  return () => { s = (s * 9301 + 49297) % 233280; return s / 233280 }
}

function FloatingParticles({ count = 18, color = 'var(--color-accent)' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const rand = seededRandom(99)
    const particles = []

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div')
      const size = 4 + rand() * 12
      const shape = SHAPES[Math.floor(rand() * SHAPES.length)]
      const x = rand() * 100
      const y = rand() * 100
      const dur = 15 + rand() * 25
      const delay = rand() * 10

      p.style.cssText = `
        position: absolute;
        left: ${x}%;
        top: ${y}%;
        width: ${size}px;
        height: ${size}px;
        pointer-events: none;
        opacity: ${0.04 + rand() * 0.08};
        background: ${color};
        border-radius: ${shape === 'circle' ? '50%' : shape === 'diamond' ? '2px' : '0'};
        transform: ${shape === 'diamond' ? 'rotate(45deg)' : 'none'};
        clip-path: ${shape === 'hex' ? 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' : 'none'};
        animation: float-particle ${dur}s ease-in-out ${delay}s infinite;
      `
      el.appendChild(p)
      particles.push(p)
    }

    return () => particles.forEach(p => p.remove())
  }, [count, color])

  return <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden z-0" />
}

export default FloatingParticles
