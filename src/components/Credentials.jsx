import Reveal from './Reveal'

function Credentials() {
  return (
    <section className="section-gradient-alt py-24 md:py-32 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-8 grid md:grid-cols-2 gap-16">
        <Reveal variant="slideLeft">
          <div className="glass rounded-2xl p-8">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent mb-4">
              Education
            </p>
            <h3 className="font-display text-2xl text-bone">
              B.E., Computer Science &amp; Engineering
            </h3>
            <p className="mt-2 text-fog text-sm">
              Rajalakshmi Institute of Technology · Chennai, Tamil Nadu, India
            </p>
            <p className="mt-1 text-fog text-sm">2016 — 2020</p>
          </div>
        </Reveal>

        <Reveal delay={0.1} variant="slideRight">
          <div className="glass rounded-2xl p-8">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent mb-4">
              Certifications
            </p>
            <h3 className="font-display text-2xl text-bone">
              Google Associate Cloud Engineer
            </h3>
            <p className="mt-2 text-fog text-sm">Google Cloud</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Credentials
