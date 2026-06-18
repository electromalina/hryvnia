import Link from 'next/link'
import Image from 'next/image'
import type { Note } from '@/data/notes'

export default function NoteCard({ note }: { note: Note }) {
  return (
    <Link href={`/notes/${note.id}`} className="specimen">
      {/* Mounted note plate */}
      <div className="specimen-mount">
        <div style={{
          position: 'relative', width: '100%', aspectRatio: '1.97',
          border: '1px solid var(--line)',
          boxShadow: '0 2px 10px rgba(32,29,22,0.12)',
          background: note.color,
          overflow: 'hidden',
        }}>
          <Image
            src={`/textures/${note.id}a.jpg`}
            alt={`₴${note.denomination} front`}
            fill
            style={{ objectFit: 'cover' }}
            sizes="(max-width: 520px) 100vw, (max-width: 980px) 50vw, 25vw"
          />
        </div>
        {/* corner registration ticks */}
        <span className="regmark" style={{ top: 12, left: 12, width: 9, height: 9, opacity: 0.5 }} />
        <span className="regmark" style={{ top: 12, right: 12, width: 9, height: 9, opacity: 0.5 }} />
      </div>

      {/* Caption */}
      <div style={{ padding: '16px 18px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
          <span className="display" style={{ fontSize: 40, fontWeight: 600, color: 'var(--ink)', lineHeight: 1 }}>
            ₴{note.denomination}
          </span>
          <span className="specimen-no mono" style={{ fontSize: 10, letterSpacing: '0.1em', color: 'var(--ink-3)' }}>
            {note.year}
          </span>
        </div>
        <p className="serif" style={{ marginTop: 8, fontSize: 16, fontStyle: 'italic', color: 'var(--ink-2)' }}>
          {note.figure}
        </p>
      </div>
    </Link>
  )
}
