import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { journey, lerp, seg } from '../lib/journey';

/** The final room: an arch that opens as the visitor reaches the contact scene. */
export default function Portal() {
  const left = useRef<THREE.Mesh>(null);
  const right = useRef<THREE.Mesh>(null);
  const lintel = useRef<THREE.Mesh>(null);
  const glow = useRef<THREE.Mesh>(null);
  const glowMaterial = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(() => {
    const p = journey.smooth;
    const open = seg(p, 0.82, 1);
    const appear = seg(p, 0.6, 0.9);

    if (left.current) left.current.position.x = -1.7 - open * 1.1;
    if (right.current) right.current.position.x = 1.7 + open * 1.1;
    if (lintel.current) {
      lintel.current.position.y = 2.45 + open * 0.55;
      lintel.current.scale.x = 1 + open * 0.42;
    }
    if (glow.current) {
      glow.current.scale.setScalar(lerp(0.55, 1.35, open));
      glow.current.visible = appear > 0.02;
    }
    if (glowMaterial.current) {
      glowMaterial.current.opacity = appear * (0.06 + open * 0.3);
    }
  });

  return (
    <group position={[0, 0, -7.8]}>
      <mesh ref={left} position={[-1.7, 0, 0]}>
        <boxGeometry args={[0.42, 5, 0.5]} />
        <meshStandardMaterial color="#15161f" metalness={0.9} roughness={0.38} envMapIntensity={1.1} />
      </mesh>
      <mesh ref={right} position={[1.7, 0, 0]}>
        <boxGeometry args={[0.42, 5, 0.5]} />
        <meshStandardMaterial color="#15161f" metalness={0.9} roughness={0.38} envMapIntensity={1.1} />
      </mesh>
      <mesh ref={lintel} position={[0, 2.45, 0]}>
        <boxGeometry args={[3.8, 0.36, 0.5]} />
        <meshStandardMaterial color="#15161f" metalness={0.9} roughness={0.38} envMapIntensity={1.1} />
      </mesh>
      <mesh ref={glow} position={[0, 0.2, -0.4]} visible={false}>
        <planeGeometry args={[3.2, 4.6]} />
        <meshBasicMaterial
          ref={glowMaterial}
          color="#7770E8"
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
