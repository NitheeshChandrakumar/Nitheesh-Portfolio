import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const rockColors = ['#6B625C', '#514946', '#8A7A6B', '#3C3B40', '#A18C75'];

const FallingRock = ({ config }) => {
  const rockRef = useRef();

  useFrame((state, delta) => {
    if (!rockRef.current) return;

    rockRef.current.position.y -= config.speed * delta;
    rockRef.current.position.x += Math.sin(state.clock.elapsedTime * config.swaySpeed + config.phase) * config.sway * delta;
    rockRef.current.rotation.x += config.rotationSpeed.x * delta;
    rockRef.current.rotation.y += config.rotationSpeed.y * delta;
    rockRef.current.rotation.z += config.rotationSpeed.z * delta;

    if (rockRef.current.position.y < -6) {
      rockRef.current.position.y = 6 + config.resetOffset;
      rockRef.current.position.x = config.x;
      rockRef.current.position.z = config.z;
    }
  });

  return (
    <mesh
      ref={rockRef}
      position={[config.x, config.y, config.z]}
      rotation={[config.rotation.x, config.rotation.y, config.rotation.z]}
      scale={config.scale}
    >
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color={config.color}
        roughness={0.88}
        metalness={0.05}
        flatShading
      />
    </mesh>
  );
};

const FallingRocks = () => {
  const rocks = useMemo(() => {
    return Array.from({ length: 34 }, (_, index) => ({
      x: THREE.MathUtils.randFloatSpread(12),
      y: THREE.MathUtils.randFloat(-5, 7),
      z: THREE.MathUtils.randFloat(-7, 2),
      scale: THREE.MathUtils.randFloat(0.12, 0.46),
      speed: THREE.MathUtils.randFloat(0.55, 1.7),
      sway: THREE.MathUtils.randFloat(0.2, 0.7),
      swaySpeed: THREE.MathUtils.randFloat(0.5, 1.4),
      phase: index * 0.71,
      resetOffset: THREE.MathUtils.randFloat(0, 3),
      color: rockColors[index % rockColors.length],
      rotation: {
        x: THREE.MathUtils.randFloat(0, Math.PI),
        y: THREE.MathUtils.randFloat(0, Math.PI),
        z: THREE.MathUtils.randFloat(0, Math.PI),
      },
      rotationSpeed: {
        x: THREE.MathUtils.randFloat(-1.2, 1.2),
        y: THREE.MathUtils.randFloat(-1.6, 1.6),
        z: THREE.MathUtils.randFloat(-1, 1),
      },
    }));
  }, []);

  return rocks.map((rock, index) => <FallingRock key={index} config={rock} />);
};

const Scene3D = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-75">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 8, 6]} intensity={2.2} color="#FFF4D6" />
        <directionalLight position={[-8, -3, 4]} intensity={0.9} color="#7C3AED" />
        <pointLight position={[0, 3, 3]} intensity={1.3} color="#00E5FF" />



        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        <Sparkles count={120} scale={12} size={2} speed={0.35} opacity={0.22} color="#C7B299" />
        <Sparkles count={80} scale={15} size={3} speed={0.18} opacity={0.22} color="#00E5FF" />
      </Canvas>
    </div>
  );
};

export default Scene3D;
