'use client'
import dynamic from 'next/dynamic'
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'

const NoteScene = dynamic(() => import('./NoteScene'), { ssr: false })

interface Props {
  denomination: string
  autoRotate?: boolean
  height?: string
}

export default function NoteViewer({ denomination, autoRotate = false, height = '420px' }: Props) {
  return (
    <div style={{ width: '100%', height, position: 'relative' }}>
      <Suspense fallback={
        <div style={{
          width: '100%', height: '100%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--muted)', fontSize: 11,
          letterSpacing: '0.2em', textTransform: 'uppercase',
          fontFamily: 'DM Mono, monospace',
        }}>
          Loading...
        </div>
      }>
        <Canvas camera={{ position: [0, 0, 3.2], fov: 42 }}>
          <NoteScene denomination={denomination} autoRotate={autoRotate} />
        </Canvas>
      </Suspense>
      <p style={{
        position: 'absolute', bottom: 16, left: '50%',
        transform: 'translateX(-50%)',
        fontFamily: 'DM Mono, monospace',
        fontSize: 9, letterSpacing: '0.2em',
        textTransform: 'uppercase', color: 'var(--muted)',
        whiteSpace: 'nowrap', pointerEvents: 'none',
      }}>
        Drag to rotate
      </p>
    </div>
  )
}
