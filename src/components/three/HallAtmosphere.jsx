import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import * as THREE from 'three'

const ACCENTS = ['#b59af5', '#5fd4d8', '#e8a7c3', '#f0b87a', '#8fb4ff']

function CameraRig({ pointerRef, reduced }) {
  useFrame(({ camera, clock }) => {
    const pointer = pointerRef.current
    const t = clock.getElapsedTime()
    const targetX = reduced ? 0 : pointer.x * 0.85
    const targetY = 1.15 + (reduced ? 0 : pointer.y * -0.4)
    camera.position.x += (targetX - camera.position.x) * (reduced ? 1 : 0.045)
    camera.position.y += (targetY - camera.position.y) * (reduced ? 1 : 0.045)
    if (!reduced) camera.position.z = 7.4 + Math.sin(t * 0.18) * 0.16
    camera.lookAt(0, 1.05, 0)
  })
  return null
}

function HaloRings({ reduced }) {
  const group = useRef()

  useFrame(({ clock }) => {
    if (!group.current || reduced) return
    const t = clock.getElapsedTime()
    group.current.rotation.z = Math.sin(t * 0.08) * 0.04
    const [a, b, c] = group.current.children
    if (a) a.rotation.z = t * 0.045
    if (b) b.rotation.z = -t * 0.032
    if (c) c.rotation.z = t * 0.021
  })

  return (
    <group ref={group} position={[0, 1.35, -2.6]}>
      <mesh rotation={[Math.PI / 2.35, 0, 0.15]}>
        <torusGeometry args={[4.35, 0.008, 8, 160]} />
        <meshBasicMaterial color="#b59af5" transparent opacity={0.32} toneMapped={false} />
      </mesh>
      <mesh rotation={[Math.PI / 1.95, 0.25, -0.3]}>
        <torusGeometry args={[5.4, 0.006, 8, 180]} />
        <meshBasicMaterial color="#5fd4d8" transparent opacity={0.2} toneMapped={false} />
      </mesh>
      <mesh rotation={[Math.PI / 2.7, -0.2, 0.5]}>
        <torusGeometry args={[3.4, 0.01, 8, 140]} />
        <meshBasicMaterial color="#e8a7c3" transparent opacity={0.18} toneMapped={false} />
      </mesh>
    </group>
  )
}

function CoreFragment({ reduced }) {
  const mesh = useRef()

  useFrame(({ clock }) => {
    if (!mesh.current || reduced) return
    const t = clock.getElapsedTime()
    mesh.current.rotation.y = t * 0.12
    mesh.current.rotation.x = Math.sin(t * 0.24) * 0.28
    mesh.current.scale.setScalar(1 + Math.sin(t * 0.85) * 0.03)
  })

  return (
    <group position={[0, 1.15, -3.4]}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial color="#c4b5fd" wireframe transparent opacity={0.16} toneMapped={false} />
      </mesh>
      <mesh scale={0.42}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#1a1430"
          emissive="#b59af5"
          emissiveIntensity={0.55}
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>
      <pointLight color="#b59af5" intensity={6} distance={8} decay={2} />
    </group>
  )
}

function DoorLightGates({ reduced }) {
  const group = useRef()

  useFrame(({ clock }) => {
    if (!group.current || reduced) return
    const t = clock.getElapsedTime()
    group.current.children.forEach((child, index) => {
      child.material.opacity = 0.055 + Math.sin(t * 0.7 + index * 1.3) * 0.02
    })
  })

  return (
    <group ref={group} position={[0, -0.15, -1.9]}>
      {ACCENTS.map((color, index) => (
        <mesh key={color} position={[(index - 2) * 1.55, 1.35, 0]}>
          <planeGeometry args={[0.95, 3.1]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.055}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  )
}

function LightShafts({ reduced }) {
  const group = useRef()

  useFrame(({ clock }) => {
    if (!group.current || reduced) return
    const t = clock.getElapsedTime()
    group.current.children.forEach((child, index) => {
      child.rotation.z = Math.sin(t * 0.07 + index) * 0.045
    })
  })

  return (
    <group ref={group} position={[0, 1.2, -4]}>
      {[-2.7, 0, 2.7].map((x, index) => (
        <mesh key={x} position={[x, 0.4, 0]} rotation={[0, 0, index === 1 ? 0 : x > 0 ? -0.12 : 0.12]}>
          <coneGeometry args={[1.25, 7.2, 18, 1, true]} />
          <meshBasicMaterial
            color={index === 0 ? '#b59af5' : index === 1 ? '#8fb4ff' : '#5fd4d8'}
            transparent
            opacity={0.028}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  )
}

function FloorGrid() {
  const grid = useMemo(() => {
    const helper = new THREE.GridHelper(26, 26, '#8f7bd6', '#241b3f')
    helper.position.set(0, -1.55, -1)
    helper.material.transparent = true
    helper.material.opacity = 0.22
    return helper
  }, [])
  return <primitive object={grid} />
}

export default function HallAtmosphere({ reduced = false }) {
  const pointerRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (reduced) return undefined
    const onPointer = (event) => {
      pointerRef.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: (event.clientY / window.innerHeight) * 2 - 1,
      }
    }
    window.addEventListener('pointermove', onPointer, { passive: true })
    return () => window.removeEventListener('pointermove', onPointer)
  }, [reduced])

  return (
    <div className="hall-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.15, 7.4], fov: 52 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        frameloop={reduced ? 'demand' : 'always'}
      >
        <Suspense fallback={null}>
          <fog attach="fog" args={['#0a0f22', 8, 24]} />
          <ambientLight intensity={0.4} />
          <pointLight position={[-4, 3, 3]} intensity={8} color="#b59af5" distance={14} decay={2} />
          <pointLight position={[4, -1, 2]} intensity={5} color="#5fd4d8" distance={12} decay={2} />
          <CameraRig pointerRef={pointerRef} reduced={reduced} />
          <HaloRings reduced={reduced} />
          <CoreFragment reduced={reduced} />
          <DoorLightGates reduced={reduced} />
          <LightShafts reduced={reduced} />
          <FloorGrid />
          <Sparkles
            count={reduced ? 0 : 90}
            scale={[17, 9, 7]}
            size={2.2}
            speed={reduced ? 0 : 0.24}
            color="#c4b5fd"
            opacity={0.32}
          />
          <Sparkles
            count={reduced ? 0 : 45}
            scale={[20, 10, 8]}
            size={1.8}
            speed={reduced ? 0 : 0.16}
            color="#5fd4d8"
            opacity={0.22}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
