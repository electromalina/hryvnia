import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import Nav from '@/components/Nav'
import NoteCarousel from '@/components/NoteCarousel'
import { getNoteById, getAdjacentNotes, notes } from '@/data/notes'

export function generateStaticParams() {
  return notes.map((n) => ({ id: n.id }))
}

/* Split a description into paragraphs on blank lines */
function toParagraphs(text: string): string[] {
  return text.split(/\n{2,}/).map((s) => s.trim()).filter(Boolean)
}

interface Props {
  params: Promise<{ id: string }>
}

export default async function NotePage({ params }: Props) {
  const { id } = await params
  const note = getNoteById(id)
  if (!note) notFound()

  const { prev, next } = getAdjacentNotes(id)

  const meta = [
    { label: 'Issued', value: note.year.toString() },
    { label: 'Format', value: note.size },
    { label: 'Substrate', value: note.material },
  ]

  const plates = [
    { roman: 'I', side: 'Obverse', img: `/portraits/${note.portrait}`, desc: note.frontDescription, cap: note.figure },
    { roman: 'II', side: 'Reverse', img: `/places/${note.place}`, desc: note.backDescription, cap: note.landmark },
  ]

  return (
    <>
      <Nav />
      <main style={{ maxWidth: 940, margin: '0 auto', padding: '120px 40px 90px' }}>

        {/* Back */}
        <Link href="/#library" className="back-link mono" style={{
          display: 'inline-flex', alignItems: 'center', gap: 10,
          fontSize: 13, letterSpacing: '0.16em', textTransform: 'uppercase',
          color: 'var(--ink)', textDecoration: 'none', marginBottom: 48,
          border: '1px solid var(--line)', borderRadius: 999, padding: '11px 22px',
        }}>
          ← Back to Catalogue
        </Link>

        {/* Tombstone header */}
        <header style={{ marginBottom: 52 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
            <span className="rule-gold" style={{ flex: 1 }} />
            <span className="eyebrow-muted">{note.figureRole}</span>
          </div>

          <h1 className="display" style={{
            fontSize: 'clamp(80px, 14vw, 150px)', fontWeight: 600,
            color: 'var(--ink)', lineHeight: 0.86, marginBottom: 18,
          }}>
            {note.denomination}
            <span className="serif" style={{
              fontStyle: 'italic', fontWeight: 300,
              fontSize: '0.36em', color: 'var(--seal)', marginLeft: 20,
              letterSpacing: '0',
            }}>Hryvnia</span>
          </h1>

          <p className="serif" style={{ fontSize: 26, fontStyle: 'italic', color: 'var(--ink-2)' }}>
            {note.figure}
          </p>
        </header>

        {/* Plate viewer */}
        <div style={{ marginBottom: 56 }}>
          <NoteCarousel note={note} />
        </div>

        {/* Spec table */}
        <div className="spec-grid" style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          border: '1px solid var(--line)', marginBottom: 90,
        }}>
          {meta.map((m, i) => (
            <div key={m.label} style={{
              padding: '20px 22px',
              borderRight: i < meta.length - 1 ? '1px solid var(--line)' : 'none',
            }}>
              <div className="mono" style={{ fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--ink-3)', marginBottom: 10 }}>
                {m.label}
              </div>
              <div className="serif" style={{ fontSize: 17, color: 'var(--ink)' }}>{m.value}</div>
            </div>
          ))}
        </div>

        {/* Plates I & II */}
        {plates.map((p) => {
          const isObverse = p.roman === 'I'
          const text = (
            <div>
              {toParagraphs(p.desc).map((para, i) => (
                <p key={i} className="serif" style={{
                  fontSize: 18, lineHeight: 1.75, color: 'var(--ink-2)', fontWeight: 350,
                  marginBottom: 16,
                }}>
                  {para}
                </p>
              ))}
            </div>
          )
          const caption = (
            <figcaption className="mono" style={{
              marginTop: 12, fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'var(--ink-3)', textAlign: 'center',
            }}>
              {p.cap}
            </figcaption>
          )
          const figure = isObverse ? (
            // Obverse: portrait, fixed tall frame
            <figure style={{ margin: 0 }}>
              <div style={{
                position: 'relative', width: 200, aspectRatio: '0.75',
                border: '1px solid var(--line)', overflow: 'hidden',
                boxShadow: '0 4px 16px rgba(32,29,22,0.16)',
              }}>
                <Image
                  src={p.img}
                  alt={p.cap}
                  fill
                  style={{ objectFit: 'cover', objectPosition: 'center top' }}
                  sizes="200px"
                />
              </div>
              {caption}
            </figure>
          ) : (
            // Reverse: landmark shown in full at its natural aspect ratio
            <figure style={{ margin: 0, textAlign: 'center' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.img}
                alt={p.cap}
                style={{
                  display: 'inline-block', width: 'auto', height: 'auto',
                  maxWidth: '100%', maxHeight: 440,
                  border: '1px solid var(--line)',
                  boxShadow: '0 4px 16px rgba(32,29,22,0.16)',
                }}
              />
              {caption}
            </figure>
          )

          return (
            <section key={p.roman} style={{ borderTop: '1px solid var(--line)', paddingTop: 44, marginBottom: 64 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 32 }}>
                <span className="display" style={{ fontSize: 56, fontWeight: 600, color: 'var(--seal)', lineHeight: 1 }}>
                  {p.roman}
                </span>
                <h2 className="display" style={{ fontSize: 40, fontWeight: 500, color: 'var(--ink)' }}>
                  {p.side}
                </h2>
              </div>

              {/* Obverse: picture left, text right — Reverse: text left, picture right */}
              <div className="plate-row" style={{
                display: 'grid',
                gridTemplateColumns: isObverse ? '200px 1fr' : '1fr 380px',
                gap: 52, alignItems: 'start',
              }}>
                {isObverse ? <>{figure}{text}</> : <>{text}{figure}</>}
              </div>
            </section>
          )
        })}

        {/* Security features */}
        <section style={{ borderTop: '1px solid var(--line)', paddingTop: 44, marginBottom: 90 }}>
          <h3 className="display" style={{ fontSize: 34, fontWeight: 500, color: 'var(--ink)', marginBottom: 18 }}>
            Security &amp; Counterfeiting
          </h3>
          {toParagraphs(note.securityIntro).map((para, i) => (
            <p key={i} className="serif" style={{ fontSize: 17, lineHeight: 1.7, color: 'var(--ink-2)', maxWidth: 640, marginBottom: 14 }}>
              {para}
            </p>
          ))}

          <div style={{ marginTop: 30, display: 'grid', gap: 0 }}>
            {note.security.map((f, i) => (
              <div key={f.title} style={{
                borderTop: '1px solid var(--line-soft)',
                padding: '18px 0',
                display: 'grid', gridTemplateColumns: '220px 1fr', gap: 28,
                ...(i === note.security.length - 1 ? { borderBottom: '1px solid var(--line-soft)' } : {}),
              }}
              className="sec-row">
                <div className="mono" style={{
                  fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase',
                  color: 'var(--seal)', lineHeight: 1.4,
                }}>
                  {f.title}
                </div>
                <p className="serif" style={{
                  fontSize: 16, lineHeight: 1.7, color: 'var(--ink-2)', fontWeight: 350,
                  whiteSpace: 'pre-line',
                }}>
                  {f.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Prev / Next */}
        <nav className="pager" style={{
          borderTop: '1px solid var(--line)', paddingTop: 36,
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14,
        }}>
          <Link href={`/notes/${prev.id}`} className="btn-line" style={{ justifyContent: 'flex-start' }}>
            <span aria-hidden>←</span>
            <span>₴{prev.denomination} · {prev.figure}</span>
          </Link>
          <Link href={`/notes/${next.id}`} className="btn-line" style={{ justifyContent: 'flex-end' }}>
            <span>₴{next.denomination} · {next.figure}</span>
            <span aria-hidden>→</span>
          </Link>
        </nav>

      </main>
    </>
  )
}
