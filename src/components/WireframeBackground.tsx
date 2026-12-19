import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

function WireframeBox({
  position,
  size,
  rotation = [0, 0, 0],
}: {
  position: [number, number, number]
  size: [number, number, number]
  rotation?: [number, number, number]
}) {
  const edges = useMemo(() => {
    const geometry = new THREE.BoxGeometry(...size)
    return new THREE.EdgesGeometry(geometry)
  }, [size])

  return (
    <lineSegments position={position} rotation={rotation} geometry={edges}>
      <lineBasicMaterial color="#000000" transparent opacity={0.15} />
    </lineSegments>
  )
}

function WireframeStairs({ position }: { position: [number, number, number] }) {
  const steps = 8
  const stepWidth = 1.2
  const stepHeight = 0.25
  const stepDepth = 0.4

  return (
    <group position={position}>
      {Array.from({ length: steps }).map((_, i) => (
        <WireframeBox
          key={i}
          position={[0, i * stepHeight + stepHeight / 2, -i * stepDepth]}
          size={[stepWidth, stepHeight, stepDepth]}
        />
      ))}
    </group>
  )
}

function RoomStructure() {
  return (
    <group rotation={[0, -0.35, 0]}>
      <gridHelper args={[24, 24, '#000000', '#e5e5e5']} position={[0, 0, 0]} />
      <WireframeBox position={[0, 2.5, -6]} size={[14, 5, 0.05]} />
      <WireframeBox position={[-7, 2.5, 0]} size={[0.05, 5, 12]} />
      <WireframeBox position={[7, 2.5, 0]} size={[0.05, 5, 12]} />
      <WireframeBox position={[2, 2, -5.9]} size={[2.5, 4, 0.05]} />
      <WireframeBox position={[2, 3.8, -5.9]} size={[2.5, 0.4, 0.05]} />
      <WireframeBox position={[4, 3.2, -2]} size={[6, 0.08, 4]} />
      <WireframeBox position={[1.2, 3.6, -2]} size={[0.08, 0.8, 4]} />
      <WireframeBox position={[6.8, 3.6, -2]} size={[0.08, 0.8, 4]} />
      <WireframeStairs position={[-4, 0, 2]} />
      <WireframeBox position={[-3.5, 0.8, 3.5]} size={[0.8, 1.6, 0.6]} />
      <WireframeBox position={[-1, 1.5, 1]} size={[0.05, 3, 5]} />
      <WireframeBox position={[5, 1.2, 3]} size={[3, 2.4, 0.05]} />
      <WireframeBox position={[3, 1.8, 0.5]} size={[2, 3.6, 2]} rotation={[0, 0.2, 0]} />
    </group>
  )
}

function ParticleTrails({ count = 120 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null)
  const velocities = useRef<Float32Array | null>(null)

  const geometry = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const vel = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16
      pos[i * 3 + 1] = Math.random() * 5 + 0.5
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12
      vel[i * 3] = (Math.random() - 0.5) * 0.02
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.01
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.02
    }

    velocities.current = vel

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return geo
  }, [count])

  useFrame(() => {
    if (!pointsRef.current || !velocities.current) return

    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute
    const pos = posAttr.array as Float32Array
    const vel = velocities.current

    for (let i = 0; i < count; i++) {
      pos[i * 3] += vel[i * 3]
      pos[i * 3 + 1] += vel[i * 3 + 1]
      pos[i * 3 + 2] += vel[i * 3 + 2]

      if (Math.abs(pos[i * 3]) > 8) vel[i * 3] *= -1
      if (pos[i * 3 + 1] > 5.5 || pos[i * 3 + 1] < 0.3) vel[i * 3 + 1] *= -1
      if (Math.abs(pos[i * 3 + 2]) > 6) vel[i * 3 + 2] *= -1

      vel[i * 3] += Math.sin(Date.now() * 0.001 + i) * 0.0003
      vel[i * 3 + 2] += Math.cos(Date.now() * 0.001 + i * 0.5) * 0.0003
    }

    posAttr.needsUpdate = true
    pointsRef.current.rotation.y += 0.0003
  })

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.04}
        color="#000000"
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  )
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime
    groupRef.current.rotation.y = -0.35 + Math.sin(t * 0.15) * 0.05
  })

  return (
    <>
      <fog attach="fog" args={['#ffffff', 8, 22]} />
      <ambientLight intensity={0.8} />
      <group ref={groupRef}>
        <RoomStructure />
        <ParticleTrails />
      </group>
    </>
  )
}

export function WireframeBackground() {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReducedMotion) {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
            transform: 'perspective(600px) rotateX(60deg) scale(2)',
            transformOrigin: 'center bottom',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white" />
      </div>
    )
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <Canvas
        camera={{ position: [6, 2.2, 9], fov: 55, near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>

      <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-transparent to-white" />
      <div className="absolute inset-0 bg-gradient-to-r from-white/60 via-transparent to-white/30" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 30% 50%, transparent 0%, rgba(255,255,255,0.5) 70%)',
        }}
      />
    </div>
  )
}
