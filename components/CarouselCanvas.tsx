'use client'
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import NoteScene from './NoteScene'

export default function CarouselCanvas({ denomination }: { denomination: string }) {
  return (
    <Canvas camera={{ position: [0, 0, 3.2], fov: 42 }}>
      <Suspense fallback={null}>
        <NoteScene denomination={denomination} enableZoom />
      </Suspense>
    </Canvas>
  )
}
