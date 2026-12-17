import { Suspense, useEffect } from 'react';
import { Environment, Lightformer } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { damp, journey } from '../lib/journey';
import Rig from './Rig';
import Structure from './Structure';
import Sculpture from './Sculpture';
import Ribbon from './Ribbon';
import Portal from './Portal';
import Dust from './Dust';

function JourneyDriver({ reduced }: { reduced: boolean }) {
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (reduced) {
      journey.smooth = journey.raw;
    } else {
      journey.smooth = damp(journey.smooth, journey.raw, 3.4, dt);
    }
    journey.px = damp(journey.px, reduced ? 0 : journey.pointerX, 2.8, dt);
    journey.py = damp(journey.py, reduced ? 0 : journey.pointerY, 2.8, dt);
  });
  return null;
}

function StaticRender({ reduced }: { reduced: boolean }) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    if (!reduced) return;
    invalidate();
    const timers = [200, 600, 1200].map((delay) => window.setTimeout(() => invalidate(), delay));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [invalidate, reduced]);

  return null;
}

export default function Experience({ reduced }: { reduced: boolean }) {
  return (
    <>
      <JourneyDriver reduced={reduced} />
      <StaticRender reduced={reduced} />

      <ambientLight intensity={0.42} color="#9c9ae8" />
      <directionalLight position={[5, 7, 4]} intensity={1.15} color="#E8E7E2" />
      <pointLight position={[-4.5, 1.6, 3]} intensity={16} distance={17} color="#7770E8" />
      <pointLight position={[3.6, -2, 2.2]} intensity={9} distance={15} color="#A7DDE1" />

      <Suspense fallback={null}>
        <Environment resolution={64}>
          <Lightformer intensity={1.7} position={[0, 4, -6]} scale={[12, 6, 1]} color="#7770E8" />
          <Lightformer intensity={1.1} position={[-6, 1, 2]} scale={[6, 8, 1]} color="#A7DDE1" />
          <Lightformer intensity={0.7} position={[6, -2, 3]} scale={[6, 6, 1]} color="#E8E7E2" />
          <Lightformer intensity={0.5} position={[0, -6, 0]} scale={[10, 10, 1]} color="#2a2b45" />
        </Environment>
      </Suspense>

      <Rig />
      <Structure />
      <Sculpture />
      <Ribbon />
      <Portal />
      <Dust />
    </>
  );
}
