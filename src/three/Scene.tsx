import { Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { FloatingPetals } from './FloatingPetals';
import { GoldParticles } from './GoldParticles';
import { RoseParticles } from '../components/RoseParticles';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useWebGLSupport } from '../hooks/useWebGLSupport';

export type ExperienceStage = 'intro' | 'entering' | 'story' | 'celebration';

interface SceneProps {
  stage: ExperienceStage;
}

function CameraRig({ stage }: { stage: ExperienceStage }) {
  const { camera, pointer } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0, 10.5));
  const lookAtTarget = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    let baseZ = 8.5;
    let baseY = 0;

    if (stage === 'intro') {
      baseZ = 10.5;
      baseY = 0.25;
    } else if (stage === 'entering') {
      baseZ = 5.4;
      baseY = 0;
    } else if (stage === 'story') {
      baseZ = 7.4;
      baseY = 0;
    } else if (stage === 'celebration') {
      baseZ = 6.6;
      baseY = -0.15;
    }

    targetPos.current.set(pointer.x * 0.45, baseY + pointer.y * 0.28, baseZ);
    camera.position.lerp(targetPos.current, 1 - Math.exp(-dt * (stage === 'entering' ? 2.6 : 1.6)));
    camera.lookAt(lookAtTarget.current);
  });

  return null;
}

export function Scene({ stage }: SceneProps) {
  const reducedMotion = useReducedMotion();
  const { supported, isMobile } = useWebGLSupport();

  if (!supported || reducedMotion) {
    return <RoseParticles reducedMotion={reducedMotion} />;
  }

  const petalCount = isMobile ? 26 : 58;
  const dustCount = isMobile ? 110 : 240;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.25, 10.5], fov: 46, near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#100D12']} />
        <fog attach="fog" args={['#100D12', 8, 22]} />

        <ambientLight intensity={0.75} color="#FFF3E1" />
        <pointLight position={[4, 5, 4]} intensity={22} distance={22} color="#D8B56D" />
        <pointLight position={[-5, -3, 3]} intensity={16} distance={18} color="#D98B9B" />
        <spotLight
          position={[0, 7, 5]}
          angle={0.55}
          penumbra={0.9}
          intensity={28}
          color="#6A142E"
        />

        <Suspense fallback={null}>
          <CameraRig stage={stage} />
          <FloatingPetals
            count={petalCount}
            speedMultiplier={stage === 'entering' ? 2.2 : stage === 'celebration' ? 1.35 : 0.95}
          />
          <GoldParticles count={dustCount} />
          <Sparkles
            count={isMobile ? 28 : 55}
            scale={[14, 10, 8]}
            size={1.9}
            speed={0.28}
            opacity={0.45}
            color="#D8B56D"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
