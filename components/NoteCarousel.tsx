'use client'
import { useState, useRef } from 'react'
import dynamic from 'next/dynamic'
import type { Note } from '@/data/notes'

const CarouselCanvas = dynamic(() => import('./CarouselCanvas'), { ssr: false })

const TABS = ['3D View', 'Front', 'Back'] as const
type Tab = typeof TABS[number]

export default function NoteCarousel({ note }: { note: Note }) {
  const [active, setActive] = useState<Tab>('3D View')

  const step = (dir: -1 | 1) => {
    const idx = TABS.indexOf(active)
    setActive(TABS[(idx + dir + TABS.length) % TABS.length])
  }

  return (
    <div>
      <div style={{
        position: 'relative', height: 380,
        background: 'var(--paper-deep)',
        border: '1px solid var(--line)',
        overflow: 'hidden',
      }}>
        {/* registration marks — hidden on the 3D view */}
        {active !== '3D View' && (
          <>
            <span className="regmark" style={{ top: 14, left: 14 }} />
            <span className="regmark" style={{ top: 14, right: 14 }} />
            <span className="regmark" style={{ bottom: 14, left: 14 }} />
            <span className="regmark" style={{ bottom: 14, right: 14 }} />
          </>
        )}

        <div style={{
          position: 'absolute', inset: 0,
          opacity: active === '3D View' ? 1 : 0,
          pointerEvents: active === '3D View' ? 'auto' : 'none',
          transition: 'opacity 0.4s',
        }}>
          <CarouselCanvas denomination={note.id} />
        </div>

        {(['Front', 'Back'] as const).map(side => (
          <div key={side} style={{
            position: 'absolute', inset: 0,
            opacity: active === side ? 1 : 0,
            pointerEvents: active === side ? 'auto' : 'none',
            transition: 'opacity 0.4s',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 40,
          }}>
            <MagnifierImage
              src={`/textures/${note.id}${side === 'Front' ? 'a' : 'b'}.jpg`}
              alt={`₴${note.denomination} ${side.toLowerCase()}`}
            />
          </div>
        ))}

        <span className="mono" style={{
          position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)',
          fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-3)',
        }}>
          {active === '3D View' ? 'Drag to rotate banknote · scroll to zoom' : active === 'Front' ? 'Plate I — Obverse' : 'Plate II — Reverse'}
        </span>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 16 }}>
        <CtrlArrow dir="←" onClick={() => step(-1)} />
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`tab-btn mono${active === tab ? ' is-active' : ''}`}
          >
            {tab}
          </button>
        ))}
        <CtrlArrow dir="→" onClick={() => step(1)} />
      </div>
    </div>
  )
}

/* Circular magnifying-lens that follows the cursor over the banknote */
function MagnifierImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [lens, setLens] = useState({ show: false, x: 0, y: 0, w: 0, h: 0 })

  const SIZE = 180   // lens diameter (px)
  const ZOOM = 2.6   // magnification factor

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    setLens({
      show: true,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      w: rect.width,
      h: rect.height,
    })
  }

  return (
    <div
      ref={ref}
      onMouseEnter={onMove}
      onMouseMove={onMove}
      onMouseLeave={() => setLens(l => ({ ...l, show: false }))}
      style={{
        position: 'relative', display: 'inline-block', lineHeight: 0,
        maxWidth: '100%', maxHeight: '100%',
        boxShadow: '0 6px 24px rgba(32,29,22,0.22)',
        border: '1px solid var(--line)',
        cursor: lens.show ? 'crosshair' : 'zoom-in',
      }}
    >
      {/* Plain img so the frame sizes to the note's exact aspect ratio */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        style={{
          display: 'block', width: 'auto', height: 'auto', maxWidth: '100%', maxHeight: 300,
          userSelect: 'none', WebkitUserSelect: 'none', WebkitUserDrag: 'none',
        } as React.CSSProperties}
      />

      {lens.show && (
        <div
          aria-hidden
          style={{
            position: 'absolute',
            left: lens.x - SIZE / 2,
            top: lens.y - SIZE / 2,
            width: SIZE, height: SIZE,
            borderRadius: '50%',
            border: '2px solid var(--seal)',
            boxShadow: '0 8px 24px rgba(32,29,22,0.35), inset 0 0 0 1px rgba(244,238,223,0.5)',
            pointerEvents: 'none',
            backgroundImage: `url(${src})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: `${lens.w * ZOOM}px ${lens.h * ZOOM}px`,
            backgroundPosition: `${-(lens.x * ZOOM - SIZE / 2)}px ${-(lens.y * ZOOM - SIZE / 2)}px`,
          }}
        />
      )}
    </div>
  )
}

function CtrlArrow({ dir, onClick }: { dir: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="ctrl-arrow" aria-label={dir === '←' ? 'Previous' : 'Next'}>
      {dir}
    </button>
  )
}
