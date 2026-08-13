import { useEffect, useRef, useState } from 'react'

const LOADER_TEXT = ['S', 'E', 'C', ' ', 'O', 'P', 'S']

function LoadingScreen({ onComplete }) {
  const [clicked, setClicked] = useState(false)
  const [complete, setComplete] = useState(false)
  const [hovered, setHovered] = useState(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    if (!clicked) return
    const t1 = setTimeout(() => setComplete(true), 1800)
    const t2 = setTimeout(() => onComplete?.(), 2600)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [clicked, onComplete])

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const onMove = (e) => {
      el.style.setProperty('--mouse-x', e.clientX + 'px')
      el.style.setProperty('--mouse-y', e.clientY + 'px')
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const handleClick = () => {
    if (!clicked) setClicked(true)
  }

  return (
    <div
      className={`loading-screen ${clicked ? 'loading-clicked' : ''} ${complete ? 'loading-complete' : ''}`}
      onClick={handleClick}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 999999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#eae5ec',
        cursor: clicked ? 'default' : 'pointer',
      }}
    >
      <div
        ref={wrapRef}
        className="loading-wrap"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          '--Lsize': '145px',
          padding: '6px',
          position: 'relative',
          borderRadius: clicked ? '5000px' : '100px',
          backgroundColor: '#000',
          overflow: 'hidden',
          transition: clicked ? '1.2s cubic-bezier(.33,.11,1,.72)' : '0.8s ease-in-out',
          transitionDelay: clicked ? '0ms' : '0.2s',
          boxShadow: clicked ? 'none' : '0 15px 15px rgba(0,0,0,0.2)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minWidth: clicked ? 'calc(100vw + 5000px)' : '0px',
          minHeight: clicked ? 'calc(100vh + 500px)' : '0px',
          transform: clicked ? 'scale(1)' : 'scale(1)',
        }}
      >
        <div
          className="loading-hover"
          style={{
            backgroundColor: '#ffffff',
            width: '250px',
            height: '120px',
            position: 'absolute',
            borderRadius: '50%',
            filter: 'blur(30px)',
            opacity: hovered && !clicked ? 1 : 0,
            transition: 'opacity 0.5s',
            pointerEvents: 'none',
          }}
        />
        <div className="loading-button" style={{
          padding: '20px 50px',
          borderRadius: '100px',
          backgroundColor: '#000',
          overflow: 'hidden',
          fontSize: '18px',
          fontWeight: 500,
          position: 'relative',
          zIndex: 9,
          color: '#eae5ec',
        }}>
          <div className="loading-content" style={{
            position: 'relative',
            backgroundColor: '#000',
            width: '100%',
            overflow: 'hidden',
            transition: '0.6s',
            textTransform: 'uppercase',
          }}>
            <div className="loading-content-in" style={{
              position: 'relative',
              width: '145px',
              overflow: 'hidden',
            }}>
              <div className="loading-content2" style={{
                position: 'relative',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                width: '145px',
                overflow: 'hidden',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                columnGap: '10px',
                textAlign: 'center',
                transition: '1s',
                maxWidth: '145px',
              }}>
                <span className="loading-icon" style={{
                  transform: complete ? 'scale(1)' : 'scale(0)',
                  opacity: complete ? 1 : 0,
                  transition: '0.5s',
                  transitionDelay: complete ? '0.5s' : '0s',
                }}>✓</span>
                {!complete && LOADER_TEXT.map((ch, i) => (
                  <span key={i} style={{
                    fontWeight: 300,
                    transition: clicked ? '1s' : 'none',
                    transform: clicked ? 'translateY(100px)' : 'none',
                    opacity: clicked ? 0 : 0.7,
                  }}>{ch}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="loading-box" style={{
            position: 'absolute',
            right: '0',
            top: '50%',
            transform: 'translate(100%, -50%)',
            width: '15px',
            height: '25px',
            backgroundColor: '#fff',
            animation: !complete ? 'blink 1s linear infinite' : 'blinkDone 0.3s forwards',
            opacity: complete ? 0 : undefined,
          }} />
        </div>
      </div>
      {!clicked && (
        <p style={{
          marginTop: '24px',
          fontSize: '12px',
          color: '#0b080c',
          opacity: 0.5,
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          fontFamily: '"JetBrains Mono", monospace',
        }}>
          click to enter
        </p>
      )}
    </div>
  )
}

export default LoadingScreen