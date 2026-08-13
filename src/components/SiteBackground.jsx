import { useEffect, useMemo, useRef } from 'react'
import { ScrollTrigger } from '../lib/gsap'

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v))
const lerp = (a, b, t) => a + (b - a) * t

function seededRandom(seed) {
  let s = seed
  return () => { s = (s * 9301 + 49297) % 233280; return s / 233280 }
}

function buildGraph() {
  const rand = seededRandom(42)
  const nodeCount = 72
  const nodes = Array.from({ length: nodeCount }, (_, i) => ({
    x: 0.06 + rand() * 0.88,
    y: 0.06 + rand() * 0.88,
    r: 1.5 + rand() * 3,
    delay: i / nodeCount,
    vx: (rand() - 0.5) * 0.0002,
    vy: (rand() - 0.5) * 0.0002,
  }))
  const edges = []
  nodes.forEach((n, i) => {
    const dists = nodes
      .map((m, j) => ({ j, d: (m.x - n.x) ** 2 + (m.y - n.y) ** 2 }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 3)
    dists.forEach(({ j }) => {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`
      if (!edges.some((e) => e.key === key)) edges.push({ key, a: i, b: j })
    })
  })
  const cx = 0.5, cy = 0.5, hexR = 0.46
  const hexPoints = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2
    return { x: cx + Math.cos(a) * hexR, y: cy + Math.sin(a) * hexR }
  })

  const floaters = Array.from({ length: 12 }, () => ({
    x: rand(), y: rand(), r: 6 + rand() * 20, vx: (rand() - 0.5) * 0.0003, vy: (rand() - 0.5) * 0.0003,
    phase: rand() * Math.PI * 2, sides: [3, 4, 6, 8][Math.floor(rand() * 4)],
  }))

  const dataDots = Array.from({ length: 40 }, () => ({
    x: rand(), y: rand(), r: 0.5 + rand() * 1, speed: 0.2 + rand() * 0.6, offset: rand() * 100,
  }))

  return { nodes, edges, hexPoints, floaters, dataDots }
}

function drawPolygon(ctx, cx, cy, r, sides) {
  if (sides < 3) return
  ctx.beginPath()
  for (let i = 0; i < sides; i++) {
    const a = (Math.PI * 2 / sides) * i - Math.PI / 2
    const x = cx + Math.cos(a) * r
    const y = cy + Math.sin(a) * r
    if (i === 0) { ctx.moveTo(x, y) } else { ctx.lineTo(x, y) }
  }
  ctx.closePath()
}

function SiteBackground() {
  const canvasRef = useRef(null)
  const progressRef = useRef(0)
  const timeRef = useRef(0)
  const dims = useRef({ w: 0, h: 0 })
  const graph = useMemo(buildGraph, [])
  const sectionsRef = useRef([
    { name: 'hero', range: [0, 0.08], color: '255,255,255' },
    { name: 'scrub', range: [0.08, 0.30], color: '200,200,200' },
    { name: 'about', range: [0.30, 0.40], color: '150,150,150' },
    { name: 'work', range: [0.40, 0.60], color: '255,255,255' },
    { name: 'skills', range: [0.60, 0.70], color: '200,200,200' },
    { name: 'impact', range: [0.70, 0.85], color: '150,150,150' },
    { name: 'contact', range: [0.85, 1.0], color: '255,255,255' },
  ])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      dims.current = { w: window.innerWidth, h: window.innerHeight }
      canvas.width = dims.current.w * dpr
      canvas.height = dims.current.h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const getSectionColor = (progress) => {
      for (let i = 0; i < sectionsRef.current.length; i++) {
        const [start, end] = sectionsRef.current[i].range
        if (progress >= start && progress < end) {
          return { color: sectionsRef.current[i].color, section: sectionsRef.current[i].name }
        }
      }
      return { color: '255,255,255', section: 'hero' }
    }

    const draw = (progress) => {
      progressRef.current = progress
      timeRef.current += 0.004
      const t = timeRef.current
      const { w, h } = dims.current
      if (!w || !h) return
      ctx.clearRect(0, 0, w, h)

      const { color: baseColor } = getSectionColor(progress)
      const side = Math.min(w, h) * 0.85
      const offX = (w - side) / 2
      const offY = (h - side) / 2
      const px = (x) => offX + x * side
      const py = (y) => offY + y * side

      // --- ambient glow ---
      const glowStrength = 0.05 + 0.08 * (0.5 + 0.5 * Math.sin(progress * Math.PI * 2))
      const glow = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * 0.7)
      glow.addColorStop(0, `rgba(${baseColor},${glowStrength})`)
      glow.addColorStop(1, 'rgba(9,9,11,0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, w, h)

      // --- additional corner glows ---
      for (let c = 0; c < 3; c++) {
        const cx = c === 0 ? 0.15 : c === 1 ? 0.85 : 0.5
        const cy = c === 0 ? 0.15 : c === 1 ? 0.85 : 0.5
        const cg = ctx.createRadialGradient(px(cx), py(cy), 0, px(cx), py(cy), Math.max(w, h) * 0.3)
        cg.addColorStop(0, `rgba(${baseColor},${0.03 + 0.02 * Math.sin(t + c * 2)})`)
        cg.addColorStop(1, 'rgba(9,9,11,0)')
        ctx.fillStyle = cg
        ctx.fillRect(0, 0, w, h)
      }

      // --- data dots (streaming) ---
      graph.dataDots.forEach((d) => {
        const yPos = ((d.y + t * d.speed * 0.03) % 1)
        const xOff = 0.02 * Math.sin(t * 0.5 + d.offset)
        const alpha = 0.1 + 0.15 * (1 - Math.abs(yPos - 0.5) * 2)
        ctx.beginPath()
        ctx.fillStyle = `rgba(${baseColor},${alpha})`
        ctx.arc(px(d.x + xOff), py(yPos), d.r, 0, Math.PI * 2)
        ctx.fill()
      })

      // --- scan line ---
      const signalPhase = (progress * 1.5 + t * 0.2) % 1
      const scanY = lerp(h * 0.05, h * 0.95, signalPhase)
      const scanGlow = ctx.createLinearGradient(0, scanY - 50, 0, scanY + 50)
      scanGlow.addColorStop(0, `rgba(${baseColor},0)`)
      scanGlow.addColorStop(0.5, `rgba(${baseColor},${0.06 * (1 - signalPhase * 0.5)})`)
      scanGlow.addColorStop(1, `rgba(${baseColor},0)`)
      ctx.fillStyle = scanGlow
      ctx.fillRect(0, scanY - 50, w, 100)

      // --- floating geometry ---
      graph.floaters.forEach((f) => {
        const fx = f.x + Math.sin(t * 0.1 + f.phase) * 0.02 + f.vx * t * 10
        const fy = f.y + Math.cos(t * 0.08 + f.phase) * 0.02 + f.vy * t * 10
        const size = f.r * (0.8 + 0.2 * Math.sin(t + f.phase))
        const alpha = 0.03 + 0.04 * (0.5 + 0.5 * Math.sin(t * 0.3 + f.phase))
        ctx.save()
        ctx.strokeStyle = `rgba(${baseColor},${alpha})`
        ctx.lineWidth = 0.5
        ctx.translate(px(fx), py(fy))
        ctx.rotate(t * 0.05 + f.phase)
        drawPolygon(ctx, 0, 0, size, f.sides)
        ctx.stroke()
        ctx.restore()
      })

      // --- graph edges ---
      graph.edges.forEach((e, i) => {
        const edgeT = clamp((Math.sin(t * 0.35 + i * 0.12) + 1) / 2)
        const a = graph.nodes[e.a]
        const b = graph.nodes[e.b]
        const mx = lerp(a.x, b.x, edgeT)
        const my = lerp(a.y, b.y, edgeT)
        const pulse = 0.6 + 0.4 * Math.sin(progress * 18 + t * 0.4 + i * 0.4)
        ctx.strokeStyle = `rgba(${baseColor},${(0.04 + 0.1 * edgeT) * pulse})`
        ctx.lineWidth = 0.8
        ctx.beginPath()
        ctx.moveTo(px(a.x), py(a.y))
        ctx.lineTo(px(mx), py(my))
        ctx.stroke()
      })

      // --- nodes ---
      graph.nodes.forEach((n) => {
        const appear = clamp((Math.sin(t * 0.25 + n.delay * 5) + 1) / 2)
        if (appear <= 0) return
        const dataPulse = 0.7 + 0.3 * Math.sin(progress * 12 + t * 0.3 + n.delay * 15)
        const nodeGlow = 3 + 8 * appear * dataPulse
        ctx.beginPath()
        ctx.fillStyle = `rgba(${baseColor},${0.2 + 0.35 * appear})`
        ctx.shadowColor = `rgba(${baseColor},${0.25 * appear})`
        ctx.shadowBlur = nodeGlow
        ctx.arc(px(n.x + n.vx * t * 20), py(n.y + n.vy * t * 20), n.r * appear * (0.5 + 0.5 * dataPulse), 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0
      })

      // --- hex shield ---
      const shieldCycle = (Math.sin(t * 0.15) + 1) / 2
      if (shieldCycle > 0.25) {
        const secureT = clamp((shieldCycle - 0.25) / 0.75)
        const pts = graph.hexPoints.map((p) => ({ x: px(p.x), y: py(p.y) }))
        let total = 0
        pts.forEach((p, i) => {
          const n = pts[(i + 1) % pts.length]
          total += Math.hypot(n.x - p.x, n.y - p.y)
        })
        const shieldPulse = 0.7 + 0.3 * Math.sin(t * 0.6)
        ctx.save()
        ctx.strokeStyle = `rgba(${baseColor},${0.2 + 0.25 * secureT})`
        ctx.lineWidth = 1.2 * shieldPulse
        ctx.shadowColor = `rgba(${baseColor},${0.15 * secureT})`
        ctx.shadowBlur = 10 * shieldPulse
        ctx.setLineDash([total, total])
        ctx.lineDashOffset = total * (1 - secureT)
        ctx.beginPath()
        ctx.moveTo(pts[0].x, pts[0].y)
        pts.slice(1).forEach((p) => ctx.lineTo(p.x, p.y))
        ctx.lineTo(pts[0].x, pts[0].y)
        ctx.stroke()
        ctx.restore()
      }

      // --- data ring (pulsing ring around center) ---
      const ringR = Math.min(w, h) * 0.28
      const ringPhase = (t * 0.15) % 1
      ctx.save()
      ctx.strokeStyle = `rgba(${baseColor},${0.04 + 0.03 * Math.sin(t * 0.3)})`
      ctx.lineWidth = 1
      ctx.setLineDash([8, 16])
      ctx.lineDashOffset = -t * 20
      ctx.beginPath()
      ctx.arc(w / 2, h / 2, ringR, 0, Math.PI * 2)
      ctx.stroke()
      ctx.restore()

      // --- ring dot ---
      const dotAngle = ringPhase * Math.PI * 2
      ctx.beginPath()
      ctx.fillStyle = `rgba(${baseColor},${0.15 + 0.1 * Math.sin(t)})`
      ctx.arc(w / 2 + Math.cos(dotAngle) * ringR, h / 2 + Math.sin(dotAngle) * ringR, 2, 0, Math.PI * 2)
      ctx.fill()
    }

    resize()
    draw(0)

    let animFrame
    const loop = () => {
      draw(progressRef.current)
      animFrame = requestAnimationFrame(loop)
    }
    animFrame = requestAnimationFrame(loop)

    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      scrub: true,
      onUpdate: (self) => { progressRef.current = self.progress },
    })

    const onResize = () => { resize(); ScrollTrigger.refresh() }
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(animFrame)
      st.kill()
    }
  }, [graph])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[-1] h-screen w-screen"
      aria-hidden="true"
    />
  )
}

export default SiteBackground
