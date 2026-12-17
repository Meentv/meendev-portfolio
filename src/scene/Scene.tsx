import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import Experience from './Experience';
import SceneFallback from './SceneFallback';
import { supportsWebGL } from '../lib/webgl';
import { usePrefersReducedMotion } from '../lib/motion';

/**
 * The single fixed canvas that holds the whole journey. It sits behind the
 * document and never takes pointer events, so the page stays fully usable.
 */
export default function Scene() {
  const reduced = usePrefersReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setMounted(true), 80);
    return () => window.clearTimeout(id);
  }, []);

  if (!supportsWebGL()) return <SceneFallback />;

  return (
    <div className="fixed inset-0 z-0" style={{ pointerEvents: 'none' }} aria-hidden="true">
      <Canvas
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0.2, 8.4], fov: 42, near: 0.1, far: 60 }}
        frameloop={reduced ? 'demand' : 'always'}
      >
        <color attach="background" args={['#090A0F']} />
        <fog attach="fog" args={['#090A0F', 10, 26]} />
        <Suspense fallback={null}>{mounted && <Experience reduced={reduced} />}</Suspense>
      </Canvas>
    </div>
  );
}
