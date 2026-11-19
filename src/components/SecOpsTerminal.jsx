import { useState, useRef, useEffect } from 'react'
import Reveal from './Reveal'

const INITIAL_OUTPUT = [
  { type: 'system', text: 'ROGITH SECOPS TELEMETRY SHELL v2.4 (x86_64-cloud-native)' },
  { type: 'system', text: 'Type a command or click an action below to simulate cloud defense operations.' },
  { type: 'info', text: 'Ready. All multi-cloud security telemetry active.' },
]

export default function SecOpsTerminal() {
  const [history, setHistory] = useState(INITIAL_OUTPUT)
  const [inputVal, setInputVal] = useState('')
  const [isSimulating, setIsSimulating] = useState(false)
  const terminalEndRef = useRef(null)

  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [history])

  const executeCommand = (cmdStr) => {
    const raw = cmdStr.trim().toLowerCase()
    if (!raw) return

    const newHistory = [...history, { type: 'user', text: `$ ${cmdStr}` }]

    switch (raw) {
      case 'help':
        newHistory.push(
          { type: 'info', text: 'Available commands:' },
          { type: 'dim', text: '  simulate-p1    - Trigger simulated P1 incident & automated SOAR response' },
          { type: 'dim', text: '  status         - Show live cloud infrastructure & SRE healthcheck' },
          { type: 'dim', text: '  mitre          - View mapped MITRE ATT&CK detection matrices' },
          { type: 'dim', text: '  skills         - List core technical proficiencies & platforms' },
          { type: 'dim', text: '  contact        - Display engineer email, phone, and location' },
          { type: 'dim', text: '  clear          - Clear terminal history' }
        )
        setHistory(newHistory)
        break

      case 'simulate-p1':
      case 'simulate':
        runSimulation(newHistory)
        return

      case 'status':
        newHistory.push(
          { type: 'accent', text: '--- CLOUD ESTATE HEALTHCHECK ---' },
          { type: 'success', text: '✓ GCP Multi-Project Fabric: HEALTHY (300+ data products active)' },
          { type: 'success', text: '✓ GKE Autonomous Mesh: 99.95% SLO Attainment' },
          { type: 'success', text: '✓ Google SecOps (Chronicle) SIEM: INGESTING (10M+ events/day)' },
          { type: 'success', text: '✓ Zero-Trust OPA Policy Gate: ENFORCED (0 secret leaks)' },
          { type: 'accent', text: 'Status: ALL CLUSTER NODES ONLINE · P1 INCIDENTS: 0' }
        )
        setHistory(newHistory)
        break

      case 'mitre':
        newHistory.push(
          { type: 'accent', text: '--- MITRE ATT&CK COVERAGE ENGINE ---' },
          { type: 'info', text: '• T1078 (Valid Accounts): YARA-L behavioral threshold active' },
          { type: 'info', text: '• T1059 (Command & Scripting Interpreter): Logstash normalized' },
          { type: 'info', text: '• T1190 (Exploit Public-Facing App): Cloud Armor WAF rules mapped' },
          { type: 'info', text: '• T1562 (Impair Defenses): Real-time audit log alert stream' },
          { type: 'success', text: 'Coverage aligned to ARC-AMPE & SOC2 Type II requirements.' }
        )
        setHistory(newHistory)
        break

      case 'skills':
        newHistory.push(
          { type: 'info', text: 'Core Stack: GCP, Azure, Google SecOps, Chronicle, Kubernetes, Terraform' },
          { type: 'info', text: 'Languages: Python, FastAPI, React, SQL, Bash, Go' },
          { type: 'info', text: 'Domains: Detection Engineering, SIEM/SOAR, DevSecOps, SRE, RAG AI' }
        )
        setHistory(newHistory)
        break

      case 'contact':
        newHistory.push(
          { type: 'accent', text: '--- ROGITH ANNAMALAI CONTACT ---' },
          { type: 'info', text: 'Email: rogithannamalai27@gmail.com' },
          { type: 'info', text: 'Location: Chennai, Tamil Nadu, India (Available for Global Remote & Relocation)' },
          { type: 'info', text: 'Experience: 6+ Years (Ex-TCS Sweden Onsite, Freelance Consultant)' }
        )
        setHistory(newHistory)
        break

      case 'clear':
        setHistory(INITIAL_OUTPUT)
        return

      default:
        newHistory.push({
          type: 'error',
          text: `Command not recognized: '${cmdStr}'. Type 'help' for valid commands.`,
        })
        setHistory(newHistory)
        break
    }
  }

  const runSimulation = (currentHist) => {
    setIsSimulating(true)
    const base = [...currentHist, { type: 'warn', text: '[SIMULATION TRIGGERED: THREAT INJECTION DETECTED]' }]
    setHistory(base)

    setTimeout(() => {
      setHistory((prev) => [
        ...prev,
        { type: 'error', text: '🚨 [CRITICAL ALERT] Suspicious GCP IAM token generation from unauthorized IP (MITRE T1078.004)' },
      ])
    }, 400)

    setTimeout(() => {
      setHistory((prev) => [
        ...prev,
        { type: 'info', text: '🔍 [CHRONICLE SIEM] Matched UDM rule "CR-YARA-0824". Confidence: 98%.' },
      ])
    }, 900)

    setTimeout(() => {
      setHistory((prev) => [
        ...prev,
        { type: 'accent', text: '⚡ [SOAR AUTO-RESPONSE] Revoked service account keys & terminated OAuth session via Cloud IAM API.' },
      ])
    }, 1400)

    setTimeout(() => {
      setHistory((prev) => [
        ...prev,
        { type: 'success', text: '✓ [CONTAINED] Threat mitigated. Incident ticket #INC-8921 logged to ServiceNow. MTTR: 1.14s.' },
      ])
      setIsSimulating(false)
    }, 2000)
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    if (!inputVal.trim() || isSimulating) return
    executeCommand(inputVal)
    setInputVal('')
  }

  return (
    <section id="terminal" className="relative overflow-hidden bg-[#080e10] py-24 md:py-32 border-t border-white/10">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-lime-400/[0.025] blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        
        {/* Section Header */}
        <Reveal>
          <div className="grid lg:grid-cols-[1fr_320px] gap-10 items-end mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[1px] bg-lime-400" />
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-lime-400">
                  INCIDENT TELEMETRY CONSOLE / 01
                </span>
              </div>

              <h2 className="text-4xl md:text-6xl lg:text-[70px] font-bold tracking-[-0.06em] leading-[0.98] text-white">
                SecOps Command
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-300 via-lime-400 to-emerald-500">
                  Terminal.
                </span>
              </h2>
            </div>

            <p className="font-sans text-sm leading-6 text-white/45">
              Simulate threat detection, MITRE ATT&amp;CK correlation rules, and self-healing SOAR automation in real time.
            </p>
          </div>
        </Reveal>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5 mb-5">
          <button
            disabled={isSimulating}
            onClick={() => executeCommand('simulate-p1')}
            className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 font-mono text-xs text-red-400 font-semibold hover:bg-red-500/20 transition-all disabled:opacity-50 cursor-pointer"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-red-400 animate-pulse" />
            <span>⚡ SIMULATE P1 THREAT</span>
          </button>

          <button
            disabled={isSimulating}
            onClick={() => executeCommand('status')}
            className="flex items-center gap-2 rounded-xl border border-lime-400/30 bg-lime-400/10 px-4 py-2.5 font-mono text-xs text-lime-300 font-semibold hover:bg-lime-400/20 transition-all disabled:opacity-50 cursor-pointer"
          >
            <span>📊 STATUS HEALTHCHECK</span>
          </button>

          <button
            disabled={isSimulating}
            onClick={() => executeCommand('mitre')}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 font-mono text-xs text-white/70 hover:text-white hover:border-lime-400/40 transition-all disabled:opacity-50 cursor-pointer"
          >
            <span>🛡️ MITRE MATRIX</span>
          </button>

          <button
            disabled={isSimulating}
            onClick={() => executeCommand('skills')}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 font-mono text-xs text-white/70 hover:text-white hover:border-lime-400/40 transition-all disabled:opacity-50 cursor-pointer"
          >
            <span>⚙️ TECH STACK</span>
          </button>

          <button
            disabled={isSimulating}
            onClick={() => executeCommand('clear')}
            className="sm:ml-auto flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 font-mono text-xs text-white/40 hover:text-white transition-all cursor-pointer"
          >
            <span>✕ CLEAR CONSOLE</span>
          </button>
        </div>

        {/* Terminal Window Box */}
        <div className="rounded-2xl border border-white/10 bg-[#101819] shadow-2xl overflow-hidden font-mono text-xs">
          {/* Titlebar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#101a1b] px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="h-3 w-3 rounded-full bg-red-500/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-lime-400/80 inline-block" />
              <span className="ml-3 font-mono text-xs text-white/50">bash — rogith@secops-cloud:~</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-white/35">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-400 animate-pulse" />
              <span>TLS 1.3 ENCRYPTED</span>
            </div>
          </div>

          {/* Console Log Area */}
          <div className="p-6 md:p-8 h-80 overflow-y-auto space-y-2.5 select-text bg-[#0d1416]/90">
            {history.map((line, i) => {
              let colorClass = 'text-white/70'
              if (line.type === 'user') colorClass = 'text-lime-300 font-semibold'
              if (line.type === 'system') colorClass = 'text-white/40'
              if (line.type === 'success') colorClass = 'text-lime-400 font-semibold'
              if (line.type === 'error') colorClass = 'text-red-400 font-semibold'
              if (line.type === 'warn') colorClass = 'text-amber-400 font-semibold'
              if (line.type === 'accent') colorClass = 'text-lime-400'
              if (line.type === 'dim') colorClass = 'text-white/50'

              return (
                <div key={i} className={`leading-relaxed ${colorClass}`}>
                  {line.text}
                </div>
              )
            })}
            <div ref={terminalEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleFormSubmit}
            className="flex items-center gap-3 border-t border-white/10 bg-[#101a1b] px-5 py-3.5"
          >
            <span className="text-lime-400 font-bold text-sm">$</span>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="type a command (e.g. 'simulate-p1', 'status', 'mitre', 'help')..."
              className="flex-1 bg-transparent text-white placeholder-white/20 outline-none text-xs font-mono"
              disabled={isSimulating}
            />
            <button
              type="submit"
              disabled={isSimulating}
              className="rounded-lg bg-lime-400 px-4 py-1.5 font-mono text-xs font-bold text-[#080e10] hover:bg-lime-300 transition-colors disabled:opacity-50 cursor-pointer"
            >
              RUN
            </button>
          </form>
        </div>

      </div>
    </section>
  )
}
