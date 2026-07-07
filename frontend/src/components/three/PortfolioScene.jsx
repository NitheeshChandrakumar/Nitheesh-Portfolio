import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, OrbitControls, Sparkles } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

function Orb({ position, color, scale = 1 }) {
  const mesh = useRef()
  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.x = state.clock.elapsedTime * 0.3
    mesh.current.rotation.y = state.clock.elapsedTime * 0.45
    mesh.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.2) * 0.08
  })

  return (
    <Float speed={1.5} rotationIntensity={1.2} floatIntensity={2}>
      <mesh ref={mesh} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color={color} roughness={0.18} metalness={0.8} emissive={color} emissiveIntensity={0.12} />
      </mesh>
    </Float>
  )
}

function Laptop() {
  const group = useRef()
  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.35, 0.05)
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -state.pointer.y * 0.15, 0.05)
  })

  return (
    <group ref={group}>
      <mesh position={[0, -0.15, 0]} rotation={[-0.08, 0, 0]}>
        <boxGeometry args={[2.6, 0.12, 1.8]} />
        <meshStandardMaterial color="#111111" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.55, -0.58]} rotation={[-0.98, 0, 0]}>
        <boxGeometry args={[2.6, 1.55, 0.08]} />
        <meshStandardMaterial color="#0b0b0b" metalness={0.9} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0.55, -0.53]} rotation={[-0.98, 0, 0]}>
        <planeGeometry args={[2.35, 1.3]} />
        <meshStandardMaterial color="#050505" emissive="#7C3AED" emissiveIntensity={0.18} />
      </mesh>
      <mesh position={[0, -0.31, 0.47]}>
        <boxGeometry args={[1.9, 0.04, 0.28]} />
        <meshStandardMaterial color="#181818" />
      </mesh>
    </group>
  )
}

export function PortfolioScene() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-aurora opacity-90" />
      <Canvas camera={{ position: [0, 0.35, 4.2], fov: 40 }} dpr={[1, 1.6]}>
        <color attach="background" args={["#050505"]} />
        <fog attach="fog" args={["#050505", 5, 11]} />
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 5, 4]} intensity={2.4} color="#ffffff" />
        <pointLight position={[-3, 0, 2]} intensity={2.2} color="#7C3AED" />
        <pointLight position={[3, -2, 2]} intensity={2.1} color="#00E5FF" />
        <group position={[1.25, -0.1, 0]}>
          <Laptop />
        </group>
        <group position={[-1.55, 0.55, 0]}>
          <Orb position={[-0.1, 0.9, 0]} color="#7C3AED" scale={0.48} />
          <Orb position={[0.9, 0.2, -0.2]} color="#00E5FF" scale={0.34} />
          <Orb position={[0.2, -0.8, 0.25]} color="#FF4D9E" scale={0.28} />
        </group>
        <Sparkles count={120} size={2} scale={[5, 3, 3]} speed={0.2} color="#ffffff" />
        <Environment preset="city" />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.55} maxPolarAngle={Math.PI / 1.8} minPolarAngle={Math.PI / 3} />
      </Canvas>
    </div>
  )
}
