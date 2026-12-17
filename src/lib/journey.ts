import { useEffect } from 'react';
import * as THREE from 'three';

/**
 * One shared, mutable description of where the visitor is in the journey.
 * The DOM scroll listener writes `raw`; the 3D scene damps it into `smooth`
 * and reads it in a single place, so every scene transition stays in step.
 */
export const journey = {
  raw: 0,
  smooth: 0,
  pointerX: 0,
  pointerY: 0,
  px: 0,
  py: 0,
  velocity: 0,
  reduced: false,
};

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** Smooth 0..1 ramp between two scroll positions. */
export const seg = (p: number, a: number, b: number) => {
  const t = clamp01((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const damp = (current: number, target: number, lambda: number, dt: number) =>
  THREE.MathUtils.damp(current, target, lambda, dt);

export function useJourneySetup(reduced: boolean) {
  useEffect(() => {
    journey.reduced = reduced;

    let frame = 0;
    const read = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      journey.raw = max > 0 ? clamp01(window.scrollY / max) : 0;
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(read);
    };
    const onPointer = (event: PointerEvent) => {
      journey.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      journey.pointerY = (event.clientY / window.innerHeight) * 2 - 1;
    };

    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('pointermove', onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('pointermove', onPointer);
    };
  }, [reduced]);
}
