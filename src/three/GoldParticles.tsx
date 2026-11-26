import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface GoldParticlesProps {
  count: number;
}

function seededRand(seed: number): number {
  const x = Math.sin(seed * 91.345 + 17.13) * 47453.5453;
  return x - Math.floor(x);
}

function createGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255, 243, 225, 1)');
    gradient.addColorStop(0.28, 'rgba(216, 181, 109, 0.85)');
    gradient.addColorStop(0.65, 'rgba(216, 181, 109, 0.2)');
    gradient.addColorStop(1, 'rgba(216, 181, 109, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function buildDustBuffers(count: number) {
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  const phases = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const r = (offset: number) => seededRand(i * 11 + offset + 3);
    positions[i * 3] = (r(0) - 0.5) * 20;
    positions[i * 3 + 1] = (r(1) - 0.5) * 14;
    positions[i * 3 + 2] = (r(2) - 0.5) * 10 - 2;
    speeds[i] = 0.08 + r(3) * 0.16;
    phases[i] = r(4) * Math.PI * 2;
  }
  return { positions, speeds, phases };
}

export function GoldParticles({ count }: GoldParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const glowMap = useMemo(() => createGlowTexture(), []);
  const { positions, speeds, phases } = useMemo(() => buildDustBuffers(count), [count]);

  useFrame((state, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const attr = pts.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      arr[idx + 1] += speeds[i] * dt;
      arr[idx] += Math.sin(t * 0.4 + phases[i]) * 0.06 * dt;
      if (arr[idx + 1] > 7.5) {
        arr[idx + 1] = -7.5;
      }
    }
    attr.needsUpdate = true;
    pts.rotation.y = Math.sin(t * 0.05) * 0.06;
  });

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={glowMap}
        color="#D8B56D"
        size={0.18}
        sizeAttenuation
        transparent
        opacity={0.78}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
