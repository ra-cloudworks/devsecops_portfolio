import Reveal from './Reveal'

const CERTIFICATIONS = [
  {
    title: 'Google Associate Cloud Engineer',
    issuer: 'Google Cloud',
    issued: 'Verified Credential',
    code: 'GCP',
    skills: ['Compute Engine', 'GKE', 'IAM', 'Cloud Storage', 'VPC Networking', 'Monitoring'],
  },
  {
    title: 'Google Security Operations (Chronicle) Practitioner',
    issuer: 'Google Cloud Security',
    issued: 'Professional Practice',
    code: 'SEC',
    skills: ['UDM Data Model', 'YARA-L Rules', 'SOAR Playbooks', 'Incident Triage', 'Logstash'],
  },
  {
    title: 'Terraform Infrastructure as Code',
    issuer: 'HashiCorp Practice',
    issued: 'Enterprise Multi-Cloud',
    code: 'IaC',
    skills: ['Modular Architecture', 'State Management', 'OPA Policy-as-Code', 'CI/CD Automation'],
  },
]

function Credentials() {
  return (
    <section className="relative overflow-hidden bg-[#080e10] py-24 md:py-32 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        
        {/* Section Header */}
        <Reveal>
          <div className="grid lg:grid-cols-[1fr_320px] gap-10 items-end mb-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[1px] bg-lime-400" />
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-lime-400">
                  ACCREDITATIONS &amp; EDUCATION / 07
                </span>
              </div>

              <h2 className="text-4xl md:text-6xl lg:text-[70px] font-bold tracking-[-0.06em] leading-[0.98] text-white">
                Credentials &amp;
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-300 via-lime-400 to-emerald-500">
                  Certifications.
                </span>
              </h2>
            </div>

            <p className="font-sans text-sm leading-6 text-white/45">
              Verified certifications, cloud security competencies, and formal engineering background.
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Education Box */}
          <Reveal className="lg:col-span-5 h-full">
            <div className="group relative h-full rounded-2xl border border-white/[0.09] bg-[#101819] p-7 md:p-8 flex flex-col justify-between overflow-hidden hover:border-lime-400/40 hover:-translate-y-1 transition-all">
              {/* Background watermark */}
              <span className="absolute -right-2 -top-8 text-[110px] font-black text-white/[0.02] leading-none pointer-events-none transition-all duration-500 group-hover:text-lime-300/[0.05]">
                EDU
              </span>

              <div className="relative z-10">
                <span className="font-mono text-[10px] tracking-[0.2em] text-lime-400 font-bold uppercase block mb-4">
                  ACADEMIC DEGREE
                </span>

                <h3 className="text-2xl font-bold text-white mb-2 tracking-tight group-hover:text-lime-200 transition-colors">
                  B.E., Computer Science &amp; Engineering
                </h3>
                <p className="text-sm text-lime-300 font-semibold mb-1">
                  Rajalakshmi Institute of Technology
                </p>
                <p className="text-xs text-white/40 font-mono">
                  Chennai, Tamil Nadu, India · 2016 — 2020
                </p>

                <div className="mt-8 pt-6 border-t border-white/10 space-y-3 text-xs text-white/50 font-sans leading-relaxed">
                  <p>✦ Core Curriculum: Distributed Systems, Operating Systems, Computer Networks, Applied Cryptography, and Cloud Architectures.</p>
                  <p>✦ 4-year engineering foundation powering modern SecOps, CI/CD pipelines, and SRE observability frameworks.</p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/40 relative z-10">
                <span>DEGREE STATUS</span>
                <span className="text-lime-400 font-bold">✓ FIRST CLASS</span>
              </div>
            </div>
          </Reveal>

          {/* Certifications Box */}
          <div className="lg:col-span-7 space-y-4">
            {CERTIFICATIONS.map((cert, i) => (
              <Reveal key={cert.title} delay={i * 0.08} variant="slideRight">
                <div className="group rounded-2xl border border-white/[0.09] bg-[#101819] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-lime-400/40 hover:-translate-y-1 transition-all">
                  <div className="flex items-start gap-4">
                    <span className="h-11 w-11 rounded-xl border border-lime-400/30 bg-lime-400/10 text-lime-300 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      {cert.code}
                    </span>
                    <div>
                      <h4 className="text-lg text-white font-bold tracking-tight group-hover:text-lime-200 transition-colors">{cert.title}</h4>
                      <p className="text-xs font-mono text-lime-400/80 mt-0.5 font-semibold">
                        {cert.issuer} · <span className="text-white/40 font-normal">{cert.issued}</span>
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {cert.skills.map((s) => (
                          <span
                            key={s}
                            className="rounded-md border border-white/[0.08] bg-white/[0.035] px-2 py-0.5 font-mono text-[10px] text-white/60"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0 flex sm:flex-col items-center sm:items-end justify-between">
                    <span className="rounded-lg border border-lime-400/30 bg-lime-400/10 text-lime-300 font-mono text-[10px] px-3 py-1 font-bold">
                      VERIFIED
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default Credentials
