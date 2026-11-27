import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const LINK_COUNT = 15

/** Peça articulada impressa em 3D: elos em hélice + anéis brancos de encaixe. */
function ArticulatedPiece({ progressRef }) {
  const group = useRef(null)
  const rings = useRef(null)
  const smooth = useRef(0)

  const links = useMemo(() => {
    const items = []
    for (let i = 0; i < LINK_COUNT; i += 1) {
      const t = i / (LINK_COUNT - 1)
      const angle = t * Math.PI * 2.4 - Math.PI * 0.55
      const radius = 0.7 + Math.sin(t * Math.PI) * 0.42
      items.push({
        key: i,
        position: [Math.cos(angle) * radius, (t - 0.5) * 2.9, Math.sin(angle) * radius],
        rotation: [angle * 0.9, angle, angle * 0.45],
        accent: i % 4 === 0,
      })
    }
    return items
  }, [])

  useFrame((state, delta) => {
    const target = progressRef.current ?? 0
    smooth.current = THREE.MathUtils.damp(smooth.current, target, 4, delta)
    const p = smooth.current
    const time = state.clock.elapsedTime

    group.current.rotation.y = p * Math.PI * 2 + time * 0.16
    group.current.rotation.x = -0.32 + p * 0.5
    group.current.rotation.z = Math.sin(time * 0.25) * 0.06
    const scale = 1 + p * 0.55
    group.current.scale.setScalar(scale)
    group.current.position.y = -p * 0.85

    rings.current.rotation.z = -time * 0.12 - p * 1.4
    rings.current.rotation.x = 0.4 + p * 0.8
  })

  return (
    <group ref={group}>
      {links.map((link) => (
        <group key={link.key} position={link.position} rotation={link.rotation}>
          <mesh>
            <capsuleGeometry args={[0.155, 0.4, 10, 24]} />
            <meshStandardMaterial
              color={link.accent ? '#00d4ff' : '#0a5cff'}
              emissive={link.accent ? '#00a3c4' : '#002a66'}
              emissiveIntensity={0.35}
              metalness={0.55}
              roughness={0.28}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.185, 0.028, 10, 28]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#8fd8ff"
              emissiveIntensity={0.25}
              metalness={0.3}
              roughness={0.35}
            />
          </mesh>
        </group>
      ))}

      <group ref={rings}>
        <mesh rotation={[Math.PI / 2.1, 0, 0]}>
          <torusGeometry args={[2.05, 0.012, 8, 120]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.45} />
        </mesh>
        <mesh rotation={[Math.PI / 1.7, 0.5, 0]}>
          <torusGeometry args={[2.45, 0.008, 8, 120]} />
          <meshBasicMaterial color="#00d4ff" transparent opacity={0.4} />
        </mesh>
        <mesh rotation={[0, Math.PI / 3, Math.PI / 2.4]}>
          <torusGeometry args={[2.8, 0.006, 8, 120]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.22} />
        </mesh>
      </group>
    </group>
  )
}

export default function Piece3D({ progressRef }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.9], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      fallback={<div className="piece__fallback" />}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 6]} intensity={2.6} color="#ffffff" />
      <directionalLight position={[-6, -3, -4]} intensity={1.6} color="#00d4ff" />
      <pointLight position={[0, 0, 3.2]} intensity={26} color="#0055ff" />
      <ArticulatedPiece progressRef={progressRef} />
    </Canvas>
  )
}
