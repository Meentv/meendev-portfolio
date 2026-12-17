import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { journey, seg } from '../lib/journey';

type Key = { p: number; pos: [number, number, number]; look: [number, number, number] };

const TRACK: Key[] = [
  { p: 0.0, pos: [0, 0.15, 8.4], look: [0, 0, 0] },
  { p: 0.18, pos: [0.75, 0.4, 6.9], look: [0, 0.1, -0.4] },
  { p: 0.3, pos: [0.6, 0.35, 6.0], look: [0, 0, -1.2] },
  { p: 0.4, pos: [0, 0.25, 5.2], look: [0, 0, 0] },
  { p: 0.48, pos: [0, 0.2, 7.0], look: [0, 0, 0] },
  { p: 0.7, pos: [0, 0.15, 8.0], look: [0, 0, -0.3] },
  { p: 0.88, pos: [0, 0.1, 8.8], look: [0, 0, -0.6] },
  { p: 1.0, pos: [0, 0.06, 9.4], look: [0, 0, -0.8] },
];

/** Moves the camera along one scroll driven track. */
export default function Rig() {
  const camera = useThree((state) => state.camera);
  const target = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  const a = useMemo(() => new THREE.Vector3(), []);
  const b = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const p = journey.smooth;
    let index = 0;
    while (index < TRACK.length - 2 && p > TRACK[index + 1].p) index += 1;

    const from = TRACK[index];
    const to = TRACK[index + 1];
    const t = seg(p, from.p, to.p);

    a.set(from.pos[0], from.pos[1], from.pos[2]);
    b.set(to.pos[0], to.pos[1], to.pos[2]);
    target.lerpVectors(a, b, t);

    a.set(from.look[0], from.look[1], from.look[2]);
    b.set(to.look[0], to.look[1], to.look[2]);
    look.lerpVectors(a, b, t);

    const mobile = state.size.width < 768;
    if (mobile) {
      target.x *= 0.55;
      target.y *= 0.9;
      target.z *= 1.32;
    }

    target.x += journey.px * (mobile ? 0.22 : 0.5);
    target.y += journey.py * (mobile ? -0.12 : -0.28);

    if (journey.reduced) {
      camera.position.copy(target);
    } else {
      camera.position.lerp(target, 1 - Math.pow(0.0015, Math.min(delta, 0.05)));
    }
    camera.lookAt(look);
  });

  return null;
}
