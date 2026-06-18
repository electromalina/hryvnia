'use client'
import { useTexture, OrbitControls, Environment } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

const W = 3        // banknote width in scene units
const D = 0.012    // paper thickness
const OFFSET = D / 2 + 0.0005 // place each face just outside the core
const FALLBACK_ASPECT = 1.97  // hryvnia ratio, used until the texture reports its size

interface BankNoteProps {
  denomination: string
  autoRotate?: boolean
  enableZoom?: boolean
}

function NoteGeometry({ denomination, autoRotate = false }: BankNoteProps) {
  const groupRef = useRef<THREE.Group>(null)

  const [frontTex, backTex] = useTexture([
    `/textures/${denomination}a.jpg`,
    `/textures/${denomination}b.jpg`,
  ])

  // Sharp + correctly color-managed textures
  frontTex.anisotropy = 16
  backTex.anisotropy  = 16
  frontTex.colorSpace = THREE.SRGBColorSpace
  backTex.colorSpace  = THREE.SRGBColorSpace

  // Derive the note's true aspect ratio from the loaded texture so the
  // model is never stretched, whatever the image's dimensions are.
  const img = frontTex.image as { width?: number; height?: number } | undefined
  const aspect = img?.width && img?.height ? img.width / img.height : FALLBACK_ASPECT
  const H = W / aspect

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4
    }
  })

  return (
    <group ref={groupRef}>
      {/* Paper core — gives physical depth and the cream-coloured edge */}
      <mesh>
        <boxGeometry args={[W, H, D]} />
        <meshStandardMaterial color="#d4c8a8" roughness={0.8} />
      </mesh>

      {/* Front face — mounted on the +Z surface. Matte paper: high roughness, no metalness. */}
      <mesh position={[0, 0, OFFSET]}>
        <planeGeometry args={[W, H]} />
        <meshStandardMaterial map={frontTex} roughness={0.95} metalness={0} envMapIntensity={0.15} />
      </mesh>

      {/* Back face — mounted on the -Z surface, flipped 180° around Y */}
      <mesh position={[0, 0, -OFFSET]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[W, H]} />
        <meshStandardMaterial map={backTex} roughness={0.95} metalness={0} envMapIntensity={0.15} />
      </mesh>
    </group>
  )
}

export default function NoteScene({ denomination, autoRotate = false, enableZoom = false }: BankNoteProps) {
  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 4, 5]} intensity={0.6} />
      <directionalLight position={[-3, -2, -3]} intensity={0.25} />
      <Environment preset="studio" environmentIntensity={0.2} />

      <NoteGeometry denomination={denomination} autoRotate={autoRotate} />

      <OrbitControls
        enableZoom={enableZoom}
        enablePan={false}
        minDistance={2}
        maxDistance={5}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 1.6}
        rotateSpeed={0.6}
      />
    </>
  )
}
