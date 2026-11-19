import { useEffect, useState } from 'react'

const SYSTEM_CHECKS = [
  'SEC_INIT :: Initializing cloud security telemetry...',
  'CLD_VERIFY :: Verifying GCP & Azure infrastructure...',
  'RUL_SYNC :: Syncing detection rules & MITRE ATT&CK matrix...',
  'ZTR_ENFORCE :: Enforcing zero-trust guardrails...',
  'SYS_READY :: Security & SRE operational environment ready',
]

function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(15)
  const [checkIdx, setCheckIdx] = useState(0)
  const [isDone, setIsDone] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          return 100
        }
        const step = Math.floor(Math.random() * 15) + 12
        return Math.min(prev + step, 100)
      })
    }, 110)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const checkTimer = setInterval(() => {
      setCheckIdx((prev) => (prev < SYSTEM_CHECKS.length - 1 ? prev + 1 : prev))
    }, 240)
    return () => clearInterval(checkTimer)
  }, [])

  useEffect(() => {
    if (progress === 100) {
      const t = setTimeout(() => {
        setIsDone(true)
        setTimeout(() => {
          onComplete?.()
        }, 400)
      }, 250)
      return () => clearTimeout(t)
    }
  }, [progress, onComplete])

  const handleSkip = () => {
    setProgress(100)
    setIsDone(true)
    setTimeout(() => {
      onComplete?.()
    }, 100)
  }

  return (
    <div
      className={`fixed inset-0 z-[999999] flex flex-col items-center justify-center px-6 transition-all duration-500 bg-[#080e10] ${
        isDone ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Ambient background glow */}
      <div className="absolute w-[400px] h-[400px] bg-lime-400/[0.04] blur-[120px] rounded-full pointer-events-none" />

      {/* Cyber Tech Card */}
      <div className="relative z-10 w-full max-w-sm rounded-2xl border border-white/[0.08] bg-[#101819] p-8 shadow-2xl text-center">
        {/* Brand Mark */}
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-lime-400/10 border border-lime-400/20 mb-4">
          <span className="font-mono text-base font-bold text-white">
            RA<span className="text-lime-400">.</span>
          </span>
        </div>

        <div className="flex items-center justify-center gap-2 mb-1">
          <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-lime-400/70">
            SYS_BOOT // 00
          </span>
        </div>

        <h2 className="text-lg font-bold text-white tracking-tight">
          Rogith Annamalai
        </h2>
        <p className="font-mono text-xs text-white/40 mt-1">
          Senior DevSecOps &amp; SRE Engineer
        </p>

        {/* Minimal Progress Bar */}
        <div className="mt-6 mb-4">
          <div className="flex justify-between items-center text-[10px] font-mono mb-2">
            <span className="text-white/40 uppercase tracking-wider">SYSTEM INITIALIZATION</span>
            <span className="text-lime-300 font-bold">{progress}%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-150 ease-out"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #84cc16, #a3e635)',
                boxShadow: '0 0 10px rgba(163,230,53,0.4)',
              }}
            />
          </div>
        </div>

        {/* Status Line */}
        <p className="font-mono text-[11px] text-white/50 h-5 truncate flex items-center justify-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-lime-400 animate-pulse" />
          <span className="truncate">{SYSTEM_CHECKS[checkIdx]}</span>
        </p>

        {/* Skip Action */}
        <button
          onClick={handleSkip}
          className="mt-5 text-xs font-mono text-white/40 hover:text-lime-300 transition-colors cursor-pointer"
        >
          [ Skip Verification → ]
        </button>
      </div>
    </div>
  )
}

export default LoadingScreen
