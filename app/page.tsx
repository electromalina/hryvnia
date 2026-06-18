import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import NoteGrid from '@/components/NoteGrid'

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <NoteGrid />
      </main>

      <footer style={{
        borderTop: '1px solid var(--line)',
        background: 'var(--paper-deep)',
        padding: '40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: 16, flexWrap: 'wrap',
      }}>
        <span className="display" style={{ fontSize: 22, fontWeight: 600, color: 'var(--ink)' }}>
          Hryvnia
        </span>
        <a
          href="https://your-portfolio-url.com"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link mono"
          style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-2)', textDecoration: 'none' }}
        >
          © Danylo Kalynovskyi
        </a>
      </footer>
    </>
  )
}
