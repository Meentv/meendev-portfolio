import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { journey, lerp, seg } from '../lib/journey';

/**
 * The signature sculpture: a knot of brushed metal that leans with the pointer
 * and withdraws as the ribbon takes over the scene.
 */
export default function Sculpture() {
  const group = useRef<THREE.Group>(null);
  const geometry = useMemo(() => new THREE.TorusKnotGeometry(0.58, 0.14, 190, 22, 2, 3), []);
  const target = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state, delta) => {
    const node = group.current;
    if (!node) return;

    const p = journey.smooth;
    const retreat = seg(p, 0.3, 0.62);
    const mobile = state.size.width < 768;

    const homeX = mobile ? 0 : 2.15;
    const homeY = mobile ? 1.35 : 0.18;
    const homeZ = mobile ? -0.8 : 0.55;

    target.set(
      lerp(homeX, mobile ? 0.2 : 0.9, retreat),
      lerp(homeY, 1.15, retreat),
      lerp(homeZ, -5.6, retreat)
    );

    if (journey.reduced) {
      node.position.copy(target);
    } else {
      node.position.lerp(target, 1 - Math.pow(0.002, Math.min(delta, 0.05)));
    }

    const spin = journey.reduced ? 0.4 : state.clock.elapsedTime * 0.16;
    node.rotation.y = spin + journey.px * 0.55;
    node.rotation.x = journey.py * 0.32 - 0.18;
    node.scale.setScalar((mobile ? 0.7 : 1) * lerp(1, 0.5, retreat));
  });

  return (
    <group ref={group}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color="#b7b4e4"
          metalness={1}
          roughness={0.24}
          clearcoat={0.6}
          clearcoatRoughness={0.3}
          envMapIntensity={1.5}
          emissive="#12102e"
          emissiveIntensity={0.6}
        />
      </mesh>
      <mesh scale={0.74}>
        <icosahedronGeometry args={[0.9, 1]} />
        <meshBasicMaterial color="#A7DDE1" wireframe transparent opacity={0.14} depthWrite={false} />
      </mesh>
    </group>
  );
}
