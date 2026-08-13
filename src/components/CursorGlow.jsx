// import { useEffect, useRef } from 'react'

// function CursorGlow() {
//   const ref = useRef(null)

//   useEffect(() => {
//     if (window.matchMedia('(pointer: coarse)').matches) return

//     const el = ref.current
//     let raf
//     let x = window.innerWidth / 2
//     let y = window.innerHeight / 2
//     let tx = x
//     let ty = y

//     const onMove = (e) => {
//       tx = e.clientX
//       ty = e.clientY
//     }

//     const loop = () => {
//       x += (tx - x) * 0.12
//       y += (ty - y) * 0.12
//       if (el) el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
//       raf = requestAnimationFrame(loop)
//     }

//     window.addEventListener('mousemove', onMove)
//     raf = requestAnimationFrame(loop)

//     return () => {
//       window.removeEventListener('mousemove', onMove)
//       cancelAnimationFrame(raf)
//     }
//   }, [])

//   return (
//     <div
//       ref={ref}
//       className="pointer-events-none fixed left-0 top-0 z-0 hidden md:block h-[500px] w-[500px] rounded-full opacity-[0.12] blur-[120px]"
//       style={{ background: 'var(--color-accent)' }}
//       aria-hidden="true"
//     />
//   )
// }

// export default CursorGlow
