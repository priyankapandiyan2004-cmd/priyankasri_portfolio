import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sparkles, Stars } from '@react-three/drei'
import * as THREE from 'three'

function useReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function OrbitingDot({ radius, speed, offset, color, tilt }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.getElapsedTime() * speed + offset
    ref.current.position.x = Math.cos(t) * radius
    ref.current.position.z = Math.sin(t) * radius
    ref.current.position.y = Math.sin(t * 1.6) * 0.25
  })
  return (
    <mesh ref={ref} rotation={tilt}>
      <sphereGeometry args={[0.045, 12, 12]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  )
}

function Core({ scrollRef, mouseRef, reducedMotion }) {
  const group = useRef()
  const inner = useRef()
  const ringA = useRef()
  const ringB = useRef()
  const halo = useRef()
  const { size } = useThree()

  const layout = useMemo(() => {
    const mobile = size.width < 900
    return mobile
      ? { position: [0, 1.35, -3.4], scale: 0.72 }
      : { position: [2.75, 0.15, -0.6], scale: 1 }
  }, [size.width])

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime()
    const scroll = scrollRef?.current ?? 0
    const mouse = mouseRef?.current ?? { x: 0, y: 0 }
    const damp = reducedMotion ? 1 : Math.min(1, delta * 2.2)
    if (!group.current) return

    const targetY = layout.position[1] + Math.sin(t * 0.45) * 0.12 - scroll * 2.6
    const targetX = layout.position[0] + (reducedMotion ? 0 : mouse.x * 0.35)
    group.current.position.x += (targetX - group.current.position.x) * damp
    group.current.position.y += (targetY - group.current.position.y) * damp

    if (!reducedMotion) {
      group.current.rotation.y += delta * 0.1
      group.current.rotation.x = Math.sin(t * 0.22) * 0.16 + mouse.y * -0.16
      group.current.rotation.z = Math.cos(t * 0.18) * 0.06
    }

    if (ringA.current) ringA.current.rotation.z = t * 0.22
    if (ringB.current) ringB.current.rotation.z = -t * 0.16
    if (inner.current) {
      const s = 1 + Math.sin(t * 1.4) * 0.04
      inner.current.scale.setScalar(s)
    }
    if (halo.current) halo.current.rotation.z = -t * 0.06
  })

  return (
    <group ref={group} position={layout.position} scale={layout.scale}>
      {/* molten digital core */}
      <mesh castShadow>
        <icosahedronGeometry args={[1.5, 4]} />
        <MeshDistortMaterial
          color="#16110b"
          roughness={0.22}
          metalness={0.9}
          emissive="#FFA24B"
          emissiveIntensity={0.16}
          distort={reducedMotion ? 0 : 0.3}
          speed={1.4}
        />
      </mesh>

      {/* faceted wire shell */}
      <mesh scale={1.07}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial color="#FFA24B" wireframe transparent opacity={0.24} toneMapped={false} />
      </mesh>

      {/* inner glow */}
      <mesh ref={inner}>
        <sphereGeometry args={[0.72, 32, 32]} />
        <meshBasicMaterial color="#FFA24B" transparent opacity={0.09} toneMapped={false} />
      </mesh>
      <pointLight color="#FFA24B" intensity={9} distance={9} decay={2} />
      <pointLight color="#34D8A0" intensity={4} distance={7} decay={2} position={[-1, -1, 1]} />

      {/* orbital rings */}
      <group rotation={[Math.PI / 2.6, 0.2, 0.3]}>
        <mesh ref={ringA}>
          <torusGeometry args={[2.35, 0.006, 8, 180]} />
          <meshBasicMaterial color="#FFA24B" transparent opacity={0.5} toneMapped={false} />
        </mesh>
      </group>
      <group rotation={[Math.PI / 1.9, -0.5, 0]}>
        <mesh ref={ringB}>
          <torusGeometry args={[2.8, 0.004, 8, 180]} />
          <meshBasicMaterial color="#34D8A0" transparent opacity={0.35} toneMapped={false} />
        </mesh>
      </group>

      {/* rotating halo */}
      <mesh ref={halo} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.25, 0.0025, 6, 220]} />
        <meshBasicMaterial color="#F3F5F6" transparent opacity={0.16} toneMapped={false} />
      </mesh>

      <OrbitingDot radius={2.35} speed={0.55} offset={0.2} color="#FFA24B" tilt={[0, 0, 0]} />
      <OrbitingDot radius={2.8} speed={0.38} offset={2.2} color="#34D8A0" tilt={[0, 0, 0]} />
      <OrbitingDot radius={3.25} speed={0.28} offset={4.1} color="#F3F5F6" tilt={[0, 0, 0]} />

      {/* satellites */}
      <Float speed={reducedMotion ? 0 : 2} rotationIntensity={1.4} floatIntensity={1.1}>
        <mesh position={[2.75, 1.55, 0.6]} scale={0.16}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#FFA24B" emissive="#FFA24B" emissiveIntensity={0.7} roughness={0.3} />
        </mesh>
      </Float>
      <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={1} floatIntensity={0.9}>
        <mesh position={[-2.6, -1.35, 1.2]} scale={0.13}>
          <torusKnotGeometry args={[1, 0.28, 90, 12]} />
          <meshStandardMaterial color="#34D8A0" emissive="#34D8A0" emissiveIntensity={0.5} roughness={0.25} />
        </mesh>
      </Float>
      <Float speed={reducedMotion ? 0 : 1.2} rotationIntensity={1.2} floatIntensity={1.4}>
        <mesh position={[1.9, -2.1, 1.8]} scale={0.1}>
          <tetrahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#F3F5F6" emissive="#F3F5F6" emissiveIntensity={0.2} roughness={0.4} />
        </mesh>
      </Float>
    </group>
  )
}

function Dust({ reducedMotion }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current || reducedMotion) return
    ref.current.rotation.y = clock.getElapsedTime() * 0.012
  })
  return (
    <group ref={ref}>
      <Sparkles count={55} scale={[18, 12, 10]} size={1.7} speed={reducedMotion ? 0 : 0.28} color="#FFA24B" opacity={0.35} />
      <Sparkles count={35} scale={[22, 14, 12]} size={2.2} speed={reducedMotion ? 0 : 0.18} color="#34D8A0" opacity={0.22} />
    </group>
  )
}

export default function Scene({ scrollRef, mouseRef }) {
  const reducedMotion = useMemo(useReducedMotion, [])

  return (
    <div className="scene" aria-hidden="true">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 9], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <fog attach="fog" args={['#07080a', 10, 26]} />
          <ambientLight intensity={0.35} />
          <directionalLight position={[6, 6, 8]} intensity={1.1} color="#F3F5F6" />
          <directionalLight position={[-8, -4, 4]} intensity={0.6} color="#34D8A0" />
          <Core scrollRef={scrollRef} mouseRef={mouseRef} reducedMotion={reducedMotion} />
          <Stars
            radius={70}
            depth={45}
            count={1800}
            factor={3.2}
            saturation={0}
            fade
            speed={reducedMotion ? 0 : 0.35}
          />
          <Dust reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  )
}
