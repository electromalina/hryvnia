'use client'
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import NoteScene from './NoteScene'

export default function HeroCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 42 }}>
      <Suspense fallback={null}>
        <NoteScene denomination="100" autoRotate />
      </Suspense>
    </Canvas>
  )
}
