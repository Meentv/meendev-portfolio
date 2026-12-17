import { useEffect, useLayoutEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { prefersReducedMotion } from '../lib/motion';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-1, 1], [-7, 7]), {
    stiffness: 90,
    damping: 20,
    mass: 0.6,
  });
  const rotateX = useSpring(useTransform(my, [-1, 1], [5, -5]), {
    stiffness: 90,
    damping: 20,
    mass: 0.6,
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const onPointer = (event: PointerEvent) => {
      mx.set((event.clientX / window.innerWidth) * 2 - 1);
      my.set((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });
    return () => window.removeEventListener('pointermove', onPointer);
  }, [mx, my, reduced]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const lines = section.querySelectorAll<HTMLElement>('.hero-line');
      const fades = section.querySelectorAll<HTMLElement>('.hero-fade');
      const sweep = section.querySelector<HTMLElement>('.hero-sweep');

      if (prefersReducedMotion()) {
        gsap.set(lines, { yPercent: 0 });
        gsap.set(fades, { opacity: 1, y: 0 });
        return;
      }

      gsap.set(lines, { yPercent: 118 });
      gsap.set(fades, { opacity: 0, y: 16 });
      gsap.set('.hero-portrait', { clipPath: 'inset(100% 0% 0% 0%)' });
      if (sweep) gsap.set(sweep, { opacity: 0, x: -60 });

      const tl = gsap.timeline({ delay: 0.25, defaults: { ease: 'power4.out' } });
      tl.to(lines, { yPercent: 0, duration: 1.2, stagger: 0.09 }, 0)
        .to(fades, { opacity: 1, y: 0, duration: 0.9, stagger: 0.09 }, 0.35)
        .to('.hero-portrait', { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'power3.inOut' }, 0.45);

      if (sweep) {
        gsap.fromTo(
          sweep,
          { x: -40, opacity: 0 },
          {
            x: window.innerWidth + 40,
            duration: 2.6,
            delay: 0.3,
            ease: 'power2.inOut',
            keyframes: { opacity: [0, 0.9, 0] },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between px-5 pb-8 pt-28 md:px-10 md:pb-10"
      aria-label="Introduction"
    >
      <div className="hero-sweep left-0" aria-hidden="true" />

      <motion.div
        ref={innerRef}
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="mx-auto w-full max-w-[1680px] flex-1"
      >
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-12">
          <div className="col-span-2 md:col-span-7">
            <p className="hero-fade label">Developer portfolio</p>
            <h1 className="display mt-6 text-[clamp(2.9rem,12vw,5rem)] uppercase md:text-[clamp(4rem,8.4vw,8.5rem)]">
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="hero-line block">I build</span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="hero-line block">what ideas</span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <span className="hero-line display-italic block normal-case text-ice">become.</span>
              </span>
            </h1>
          </div>

          <div className="col-span-1 row-span-2 row-start-2 md:col-span-4 md:col-start-9 md:row-span-2 md:row-start-1">
            <div className="hero-portrait" style={{ perspective: 1000 }}>
              <motion.div
                style={reduced ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="portrait-frame aspect-[3/4] w-full"
              >
                <img
                  src="/portrait.jpg"
                  alt="Alameen Ahmed"
                  className="portrait-img"
                  width={1000}
                  height={1335}
                />
                <span className="corner-tick left-2 top-2 border-l border-t" aria-hidden="true" />
                <span className="corner-tick bottom-2 right-2 border-b border-r" aria-hidden="true" />
              </motion.div>
              <div className="mt-3 flex items-center justify-between">
                <span className="label">Alameen Ahmed</span>
                <span className="label hidden md:inline">MEENDEV</span>
              </div>
            </div>
          </div>

          <div className="col-span-1 self-end md:col-span-6 md:col-start-1">
            <p className="hero-fade max-w-[38ch] text-[15px] leading-relaxed text-soft/70 md:text-base">
              I&apos;m Alameen Ahmed. Developer and problem solver creating digital experiences,
              products and technology.
            </p>
            <div className="hero-fade mt-6 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn btn-primary">
                See the work
                <ArrowDown size={14} aria-hidden="true" />
              </a>
              <a href="#contact" className="btn">
                Start a conversation
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="mx-auto mt-10 w-full max-w-[1680px]">
        <div className="hairline" />
        <div className="flex items-center justify-between pt-4">
          <a href="#journey" className="label flex items-center gap-2 hover:text-soft">
            <span className="relative flex h-6 w-[1px] overflow-hidden bg-soft/20">
              <span className="absolute inset-x-0 top-0 h-2 animate-[scrollcue_2.4s_ease-in-out_infinite] bg-ice" />
            </span>
            Scroll
          </a>
          <p className="label text-right">Frontend · Full stack · Interfaces</p>
        </div>
      </div>
    </section>
  );
}
