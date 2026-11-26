import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FloatingPetalsProps {
  count: number;
  speedMultiplier?: number;
}

interface PetalSeed {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  rotSpeedX: number;
  rotSpeedY: number;
  rotSpeedZ: number;
  swayPhase: number;
  swayAmp: number;
  scale: number;
}

function seededRand(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function createPetalGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.22);
  shape.bezierCurveTo(0.18, -0.14, 0.24, 0.12, 0.08, 0.24);
  shape.bezierCurveTo(0.02, 0.28, -0.02, 0.28, -0.08, 0.24);
  shape.bezierCurveTo(-0.24, 0.12, -0.18, -0.14, 0, -0.22);

  const geometry = new THREE.ShapeGeometry(shape, 8);
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const zCurve = x * x * 1.6 - y * y * 0.4;
    pos.setZ(i, zCurve);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function buildPetalSeeds(count: number): PetalSeed[] {
  const items: PetalSeed[] = [];
  for (let i = 0; i < count; i++) {
    const r = (offset: number) => seededRand(i * 17 + offset + 1);
    items.push({
      x: (r(0) - 0.5) * 18,
      y: (r(1) - 0.5) * 14,
      z: (r(2) - 0.5) * 8 - 1.5,
      vx: (r(3) - 0.5) * 0.12,
      vy: -(0.22 + r(4) * 0.35),
      rotX: r(5) * Math.PI * 2,
      rotY: r(6) * Math.PI * 2,
      rotZ: r(7) * Math.PI * 2,
      rotSpeedX: (r(8) - 0.5) * 0.65,
      rotSpeedY: (r(9) - 0.5) * 0.75,
      rotSpeedZ: (r(10) - 0.5) * 0.45,
      swayPhase: r(11) * Math.PI * 2,
      swayAmp: 0.25 + r(12) * 0.45,
      scale: 0.55 + r(13) * 0.65,
    });
  }
  return items;
}

export function FloatingPetals({ count, speedMultiplier = 1 }: FloatingPetalsProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const geometry = useMemo(() => createPetalGeometry(), []);
  const seedsRef = useRef<PetalSeed[]>([]);

  useEffect(() => {
    seedsRef.current = buildPetalSeeds(count);
    const mesh = meshRef.current;
    if (!mesh) return;
    const palette = [
      new THREE.Color('#8A1C3B'),
      new THREE.Color('#68122B'),
      new THREE.Color('#D98B9B'),
      new THREE.Color('#B54362'),
      new THREE.Color('#4B0E20'),
    ];
    for (let i = 0; i < count; i++) {
      mesh.setColorAt(i, palette[i % palette.length]);
    }
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  }, [count]);

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    const seeds = seedsRef.current;
    if (!mesh || seeds.length < count) return;
    const dt = Math.min(delta, 0.05) * speedMultiplier;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const p = seeds[i];
      p.y += p.vy * dt;
      p.x += (p.vx + Math.sin(t * 0.7 + p.swayPhase) * p.swayAmp) * dt;
      p.rotX += p.rotSpeedX * dt;
      p.rotY += p.rotSpeedY * dt;
      p.rotZ += p.rotSpeedZ * dt;

      if (p.y < -7.5) {
        p.y = 7.5;
        p.x = (seededRand(i + t) - 0.5) * 18;
      }

      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.rotX, p.rotY, p.rotZ);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[geometry, undefined, count]} frustumCulled={false}>
      <meshStandardMaterial
        side={THREE.DoubleSide}
        roughness={0.55}
        metalness={0.12}
        transparent
        opacity={0.86}
      />
    </instancedMesh>
  );
}
