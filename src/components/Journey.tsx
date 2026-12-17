import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

export default function Journey() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const trigger = {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.6,
      };

      gsap.fromTo('.marquee-a', { xPercent: -5 }, { xPercent: 5, ease: 'none', scrollTrigger: trigger });
      gsap.fromTo('.marquee-b', { xPercent: 5 }, { xPercent: -5, ease: 'none', scrollTrigger: trigger });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef}>
      <section id="journey" className="relative h-[210vh]" aria-label="The journey">
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
          <div className="mx-auto w-full max-w-[1680px] px-5 md:px-10">
            <div className="flex items-center justify-between">
              <span className="label">02 / The journey</span>
              <span className="label hidden md:inline">Scroll drives the ribbon</span>
            </div>
          </div>

          <div className="mt-6 select-none md:mt-10" aria-hidden="true">
            <div className="marquee-a display whitespace-nowrap pl-[6vw] text-[19vw] uppercase leading-[0.8] text-soft">
              Ideas into
            </div>
            <div className="marquee-b display hollow whitespace-nowrap pr-[6vw] text-right text-[19vw] uppercase leading-[0.8]">
              Reality
            </div>
          </div>

          <div className="mx-auto mt-8 w-full max-w-[1680px] px-5 md:mt-12 md:px-10">
            <div className="hairline" />
            <div className="flex flex-col gap-4 pt-4 md:flex-row md:items-start md:justify-between">
              <p className="max-w-[34ch] text-[15px] leading-relaxed text-soft/65">
                Fragments of the work travel along a ribbon through the scene. Keep scrolling and
                they come apart. Scroll back and they return to it.
              </p>
              <span className="label md:text-right">01 Arrival · 02 Journey · 03 Transformation</span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative h-[150vh]" aria-label="The transformation">
        <div className="sticky top-0 flex h-[100svh] flex-col justify-end px-5 pb-14 md:px-10 md:pb-20">
          <div className="mx-auto w-full max-w-[1680px]">
            <span className="label">03 / The transformation</span>
            <h2 className="display mt-4 max-w-[14ch] text-[clamp(2rem,4.8vw,4.2rem)]">
              The pieces find their place.
            </h2>
            <p className="mt-4 max-w-[42ch] text-[15px] leading-relaxed text-soft/65">
              What was floating becomes something you can open. The work below is the same work the
              ribbon was carrying.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
