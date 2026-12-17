import { Fragment, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../lib/motion';
import Reveal from './Reveal';

gsap.registerPlugin(ScrollTrigger);

const bio = [
  'I build interfaces. That is the short version. The longer one is that I like taking something that only exists as an idea and getting it onto a screen where people can actually use it.',
  'Most of what I make starts with a problem I have seen myself: a campus that runs its commerce through group chats, a small business taking orders by message, a study routine with no way of showing what you have not learned yet. I build the thing that fixes it, then keep refining it until it feels obvious.',
  'I work across the front end and the parts behind it. React and TypeScript for interfaces, Node and Postgres when there is data to keep, Three.js when a flat page will not do the job. I care about how it performs on a cheap phone, how it reads in daylight, and whether someone can use it without being taught.',
  'I am also interested in the business side: what makes a product worth building, who it is for, and whether it earns its place. That interest is why most of these projects are products rather than demos.',
];

const skills = [
  { area: 'Frontend', stack: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'] },
  { area: 'Full stack', stack: ['Node.js', 'Supabase', 'PostgreSQL', 'REST'] },
  { area: 'Interface and motion', stack: ['Three.js', 'React Three Fiber', 'GSAP', 'CSS animation'] },
  { area: 'Mobile', stack: ['Responsive layouts', 'Touch interaction', 'Offline tolerant interfaces'] },
  { area: 'Problem solving', stack: ['Product scoping', 'Debugging', 'Performance budgets'] },
];

function BioParagraph({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const words = el.querySelectorAll<HTMLElement>('.bio-word');

    const anim = gsap.fromTo(
      words,
      { opacity: 0.4 },
      {
        opacity: 1,
        stagger: 0.03,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 92%', end: 'bottom 72%', scrub: 0.4 },
      }
    );

    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, []);

  return (
    <p ref={ref} className={className}>
      {text.split(' ').map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="bio-word">{word}</span>{' '}
        </Fragment>
      ))}
    </p>
  );
}

export default function About() {
  return (
    <section id="about" className="relative px-5 py-24 md:px-10 md:py-32" aria-label="About Alameen Ahmed">
      <div className="mx-auto w-full max-w-[1680px]">
        <Reveal>
          <span className="label">05 / The person</span>
          <h2 className="display mt-6 text-[clamp(2.8rem,10vw,8rem)] uppercase leading-[0.84]">
            Alameen
            <br />
            Ahmed.
          </h2>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.24em] text-ice/80">
            Developer. Problem solver. Builder.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-5">
            <div className="md:sticky md:top-28">
              <div className="portrait-frame aspect-[4/5] w-full">
                <img
                  src="/portrait.jpg"
                  alt="Alameen Ahmed"
                  className="portrait-img"
                  loading="lazy"
                  style={{ objectPosition: '50% 18%' }}
                />
                <span className="corner-tick left-2 top-2 border-l border-t" aria-hidden="true" />
                <span className="corner-tick bottom-2 right-2 border-b border-r" aria-hidden="true" />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="label">Alameen Ahmed</span>
                <span className="label">MEENDEV</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="space-y-6 text-[15px] leading-[1.85] text-soft/75 md:text-base">
              {bio.map((paragraph) => (
                <BioParagraph key={paragraph.slice(0, 24)} text={paragraph} />
              ))}
            </div>

            <div className="mt-16">
              <div className="flex items-end justify-between">
                <span className="label">Technical system</span>
                <span className="label hidden md:inline">What I reach for</span>
              </div>

              <div className="mt-6">
                {skills.map((group, index) => (
                  <div key={group.area} className="skill-row md:grid-cols-[auto_1fr]">
                    <div className="flex items-baseline gap-4">
                      <span className="label">0{index + 1}</span>
                      <h3 className="display text-[clamp(1.3rem,2vw,1.8rem)]">{group.area}</h3>
                    </div>
                    <ul className="flex flex-wrap gap-2 md:justify-end">
                      {group.stack.map((item) => (
                        <li key={item} className="tech-chip">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="hairline" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
