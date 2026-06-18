import { notes } from '@/data/notes'
import NoteCard from './NoteCard'

export default function NoteGrid() {
  return (
    <section id="library" style={{ padding: '110px 40px 130px', position: 'relative' }}>
      {/* Section header — catalogue masthead */}
      <div style={{
        display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
        gap: 24, flexWrap: 'wrap', marginBottom: 8,
      }}>
        <div>
          <span className="eyebrow" style={{ display: 'block', marginBottom: 16 }}>The Collection</span>
          <h2 className="display" style={{
            fontSize: 'clamp(48px, 7vw, 104px)',
            fontWeight: 600, color: 'var(--ink)',
          }}>
            All Denominations
          </h2>
        </div>
        <p className="mono" style={{
          fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase',
          color: 'var(--ink-2)', paddingBottom: 12,
        }}>
          {notes.length} Banknotes · ₴5 – ₴1000
        </p>
      </div>

      <hr className="rule" style={{ margin: '28px 0 48px' }} />

      <div className="note-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 20,
      }}>
        {notes.map((note) => (
          <NoteCard key={note.id} note={note} />
        ))}
      </div>
    </section>
  )
}
