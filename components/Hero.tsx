'use client'
import dynamic from 'next/dynamic'

const HeroCanvas = dynamic(() => import('./HeroCanvas'), { ssr: false })

/* Guilloché rosette — the spirograph line-work engraved on banknotes */
function Guilloche() {
  const rings = Array.from({ length: 30 })
  return (
    <svg viewBox="-160 -160 320 320" aria-hidden style={{
      position: 'absolute', inset: 0, width: '100%', height: '100%',
      opacity: 0.5, pointerEvents: 'none',
    }}>
      <g fill="none" stroke="var(--gold)" strokeWidth="0.4" opacity="0.5">
        {rings.map((_, i) => (
          <ellipse key={i} rx="150" ry="56" transform={`rotate(${i * 12})`} />
        ))}
      </g>
      <g fill="none" stroke="var(--seal)" strokeWidth="0.35" opacity="0.25">
        {rings.map((_, i) => (
          <ellipse key={i} rx="96" ry="96" transform={`rotate(${i * 12}) scale(${1 - i * 0.022})`} />
        ))}
      </g>
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="hero" style={{
      minHeight: '100vh',
      display: 'grid',
      gridTemplateColumns: '1.05fr 0.95fr',
      alignItems: 'center',
      padding: '132px 40px 80px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Left — editorial column */}
      <div style={{ position: 'relative', zIndex: 2, maxWidth: 600 }}>
        <h1 className="display rise" style={{
          animationDelay: '0.12s',
          fontSize: 'clamp(76px, 11vw, 158px)',
          fontWeight: 600,
          color: 'var(--ink)',
          marginBottom: 36,
        }}>
          Hryvnia
        </h1>

        <p className="display rise" style={{
          animationDelay: '0.2s',
          fontStyle: 'italic', fontWeight: 300,
          fontSize: 'clamp(22px, 3vw, 34px)',
          color: 'var(--seal)', lineHeight: 1.1,
          marginBottom: 34,
        }}>
          the currency of Ukraine, plate&nbsp;by&nbsp;plate.
        </p>

        <p className="lede rise" style={{ animationDelay: '0.28s', maxWidth: 440, marginBottom: 42 }}>
          A look at all eight hryvnia banknotes — the people and places
          featured on each one, and the security features that protect them.
        </p>

        <div className="rise" style={{ animationDelay: '0.36s', display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          <a href="#library" className="btn-seal">Open the Catalogue <span aria-hidden>↓</span></a>
        </div>
      </div>

      {/* Right — engraved specimen */}
      <div className="hero-art" style={{ position: 'relative', height: 620, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="rise" style={{ animationDelay: '0.2s', position: 'absolute', inset: '6% 0', }}>
          <Guilloche />
        </div>
        <div className="rise" style={{ animationDelay: '0.3s', position: 'relative', zIndex: 1, width: '100%', height: '100%' }}>
          <HeroCanvas />
        </div>
      </div>

    </section>
  )
}
