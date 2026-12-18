import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { MathUtils } from 'three'

export default function MonTechCore({ reducedMotion = false }) {
  const core = useRef()
  const ringOne = useRef()
  const ringTwo = useRef()
  const ringThree = useRef()

  useFrame((state, delta) => {
    if (reducedMotion) return

    const time = state.clock.elapsedTime

    core.current.rotation.y += delta * 0.25
    core.current.rotation.x = MathUtils.lerp(
      core.current.rotation.x,
      state.pointer.y * 0.4,
      0.04
    )

    ringOne.current.rotation.x = time * 0.25
    ringOne.current.rotation.y = time * 0.15

    ringTwo.current.rotation.y = -time * 0.3
    ringTwo.current.rotation.z = time * 0.2

    ringThree.current.rotation.x = -time * 0.15
    ringThree.current.rotation.z = time * 0.25
  })

  return (
    <Float
      speed={reducedMotion ? 0 : 1.5}
      rotationIntensity={0.25}
      floatIntensity={0.6}
    >
      <group>
        <mesh ref={core}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color="#c9a34e"
            metalness={0.95}
            roughness={0.18}
          />
        </mesh>

        <mesh scale={1.045}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshBasicMaterial
            color="#ffdc82"
            wireframe
            transparent
            opacity={0.25}
          />
        </mesh>

        <mesh ref={ringOne} rotation={[0.7, 0, 0]}>
          <torusGeometry args={[1.65, 0.035, 24, 128]} />
          <meshStandardMaterial
            color="#d4af37"
            metalness={0.9}
            roughness={0.2}
            emissive="#a97818"
            emissiveIntensity={0.5}
          />
        </mesh>

        <mesh ref={ringTwo} rotation={[1.4, 0.5, 0]}>
          <torusGeometry args={[1.9, 0.025, 24, 128]} />
          <meshStandardMaterial
            color="#f5d88b"
            metalness={0.9}
            roughness={0.2}
            emissive="#b78b32"
            emissiveIntensity={0.4}
          />
        </mesh>

        <mesh ref={ringThree} rotation={[0.2, 1.2, 0.8]}>
          <torusGeometry args={[2.15, 0.015, 16, 128]} />
          <meshBasicMaterial
            color="#d4af37"
            transparent
            opacity={0.6}
          />
        </mesh>
      </group>
    </Float>
  )
}