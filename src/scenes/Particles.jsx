import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function Particles({
  count = 600,
  reducedMotion = false,
}) {
  const points = useRef()

  const positions = useMemo(() => {
    const array = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const radius = 2.6 + Math.random() * 4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      array[i * 3] =
        radius * Math.sin(phi) * Math.cos(theta)

      array[i * 3 + 1] =
        radius * Math.sin(phi) * Math.sin(theta)

      array[i * 3 + 2] =
        radius * Math.cos(phi)
    }

    return array
  }, [count])

  useFrame((_, delta) => {
    if (reducedMotion) return

    points.current.rotation.y += delta * 0.025
    points.current.rotation.x += delta * 0.01
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#d4af37"
        size={0.025}
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}