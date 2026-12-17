import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { journey, lerp, seg } from '../lib/journey';

const COUNT = 30;

/**
 * The architectural ribs. They start folded around the hero and open into a
 * colonnade as the visitor begins to scroll, then settle back for the final room.
 */
export default function Structure() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const ringTop = useRef<THREE.Mesh>(null);
  const ringBottom = useRef<THREE.Mesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const size = useThree((state) => state.size);
  const mobile = size.width < 768;

  useFrame((state) => {
    const instanced = mesh.current;
    if (!instanced) return;

    const p = journey.smooth;
    const unfold = seg(p, 0.01, 0.36);
    const settle = seg(p, 0.62, 0.92);
    const drift = state.clock.elapsedTime * 0.035 + p * Math.PI * 1.15;
    const radius = lerp(0.62, mobile ? 2.5 : 3.35, unfold) * lerp(1, 0.82, settle);
    const height = lerp(0.3, 1, unfold) * lerp(1, 0.62, settle);

    for (let i = 0; i < COUNT; i += 1) {
      const angle = (i / COUNT) * Math.PI * 2 + drift;
      const r = radius * (0.94 + 0.06 * Math.sin(i * 1.7));
      dummy.position.set(
        Math.cos(angle) * r,
        Math.sin(i * 0.9) * 0.3 * unfold,
        Math.sin(angle) * r - 1.5
      );
      dummy.rotation.set(0, -angle, 0);
      dummy.scale.set(1, height * (0.5 + 0.5 * Math.abs(Math.sin(i * 1.3))), 1);
      dummy.updateMatrix();
      instanced.setMatrixAt(i, dummy.matrix);
    }
    instanced.instanceMatrix.needsUpdate = true;

    const ringScale = lerp(0.3, 1, unfold) * lerp(1, 0.82, settle);
    if (ringTop.current) ringTop.current.scale.setScalar(ringScale);
    if (ringBottom.current) ringBottom.current.scale.setScalar(ringScale);
  });

  return (
    <group>
      <instancedMesh ref={mesh} args={[undefined as unknown as THREE.BufferGeometry, undefined as unknown as THREE.Material, COUNT]} frustumCulled={false}>
        <boxGeometry args={[0.042, 4.6, 0.042]} />
        <meshStandardMaterial color="#20222f" metalness={0.95} roughness={0.26} envMapIntensity={1.5} />
      </instancedMesh>

      <mesh ref={ringTop} position={[0, 2.3, -1.5]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.35, 0.008, 6, 128]} />
        <meshBasicMaterial color="#A7DDE1" transparent opacity={0.22} depthWrite={false} />
      </mesh>
      <mesh ref={ringBottom} position={[0, -2.3, -1.5]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.35, 0.008, 6, 128]} />
        <meshBasicMaterial color="#A7DDE1" transparent opacity={0.14} depthWrite={false} />
      </mesh>
    </group>
  );
}
