import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { useReducedMotion } from 'motion/react'

import MonTechCore from './MonTechCore'
import Particles from './Particles'

export default function HeroScene() {
  const reducedMotion = useReducedMotion()

  return (
    <Canvas
      camera={{
        position: [0, 0, 7.5],
        fov: 45,
      }}
      dpr={[1, 2]}
      frameloop={reducedMotion ? 'demand' : 'always'}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      fallback={<div className="hero-orb-fallback" />}
    >
      <ambientLight intensity={0.4} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={3}
        color="#ffe6ae"
      />

      <pointLight
        position={[-4, -2, 3]}
        intensity={20}
        color="#d4af37"
      />

      <pointLight
        position={[0, 3, -4]}
        intensity={25}
        color="#ffffff"
      />

      <Suspense fallback={null}>
        <Environment resolution={256}>
          <Lightformer
            intensity={4}
            color="#fff4d6"
            position={[0, 5, -2]}
            scale={[10, 3, 1]}
            rotation={[Math.PI / 2, 0, 0]}
          />

          <Lightformer
            intensity={3}
            color="#d4af37"
            position={[-5, 0, 0]}
            scale={[5, 5, 1]}
            rotation={[0, Math.PI / 2, 0]}
          />

          <Lightformer
            intensity={2}
            color="#ffffff"
            position={[5, 0, 0]}
            scale={[3, 8, 1]}
            rotation={[0, -Math.PI / 2, 0]}
          />
        </Environment>

        <MonTechCore reducedMotion={reducedMotion} />

        <Particles
          count={600}
          reducedMotion={reducedMotion}
        />
      </Suspense>
    </Canvas>
  )
}