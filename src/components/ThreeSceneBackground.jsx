import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'

const pseudoRandom = (seed) => {
  const x = Math.sin(seed * 127.1) * 43758.5453123
  return x - Math.floor(x)
}

function NeuralPoints() {
  const pointsRef = useRef(null)
  const sphere = useMemo(() => {
    const positions = new Float32Array(2400)

    for (let i = 0; i < 800; i += 1) {
      const i3 = i * 3
      positions[i3] = (pseudoRandom(i + 11) - 0.5) * 14
      positions[i3 + 1] = (pseudoRandom(i + 31) - 0.5) * 12
      positions[i3 + 2] = (pseudoRandom(i + 71) - 0.5) * 9
    }

    return positions
  }, [])

  useFrame((state, delta) => {
    if (!pointsRef.current) return

    pointsRef.current.rotation.y += delta * 0.055
    pointsRef.current.rotation.x = state.pointer.y * 0.2
    pointsRef.current.rotation.z = state.pointer.x * 0.12
  })

  return (
    <Points ref={pointsRef} positions={sphere} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#66d8ff"
        size={0.045}
        sizeAttenuation
        depthWrite={false}
        opacity={0.8}
      />
    </Points>
  )
}

function ThreeSceneBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-[9] opacity-60">
      <Canvas camera={{ position: [0, 0, 6], fov: 62 }} dpr={[1, 1.5]}>
        <Suspense fallback={null}>
          <NeuralPoints />
        </Suspense>
      </Canvas>
    </div>
  )
}

export default ThreeSceneBackground
