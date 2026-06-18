'use client'
import Link from 'next/link'

export default function Nav() {
  return (
    <nav
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '16px 40px',
        background: 'rgba(234, 226, 206, 0.82)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid var(--line)',
      }}
    >
      <Link href="/" style={{ display: 'flex', alignItems: 'baseline', gap: 12, textDecoration: 'none' }}>
        <span className="display" style={{ fontSize: 28, fontWeight: 600, color: 'var(--ink)', lineHeight: 1 }}>
          Hryvnia
        </span>
      </Link>

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 28 }}>
        <Link href="/#library" className="navlink mono" style={{
          fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase',
          color: 'var(--ink)', textDecoration: 'none',
          border: '1px solid var(--line)', padding: '9px 20px',
        }}>
          Library
        </Link>
      </div>
    </nav>
  )
}
