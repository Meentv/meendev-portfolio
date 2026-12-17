import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { leadProjects, otherProjects } from '../data/projects';
import { prefersReducedMotion } from '../lib/motion';
import CosmosMark from './CosmosMark';
import Reveal from './Reveal';

gsap.registerPlugin(ScrollTrigger);

type Props = {
  onOpen: (slug: string) => void;
};

export default function Work({ onOpen }: Props) {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.work-card').forEach((card) => {
        const image = card.querySelector('img');
        if (!image) return;
        gsap.fromTo(
          image,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={rootRef} className="relative px-5 pb-24 pt-24 md:px-10 md:pb-32" aria-label="Selected work">
      <div className="mx-auto w-full max-w-[1680px]">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="label">04 / Selected work</span>
              <h2 className="display mt-5 max-w-[18ch] text-[clamp(2.4rem,6vw,5rem)]">
                Ten builds, and the problems behind them.
              </h2>
            </div>
            <p className="max-w-[32ch] text-sm leading-relaxed text-soft/60">
              Every project below is live or has been shipped. Open a case study for the problem, the
              approach and what was actually built.
            </p>
          </div>
          <div className="mt-10 hairline" />
        </Reveal>

        <div className="mt-10 md:mt-14">
          {leadProjects.map((project, index) => (
            <article
              key={project.slug}
              className="work-card sticky mb-6 overflow-hidden md:mb-8"
              style={{ top: `${88 + index * 18}px` }}
            >
              <div className="grid md:grid-cols-[1.05fr_0.95fr]">
                <div className="work-media aspect-[16/11] md:aspect-auto md:h-[58vh]">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} interface`}
                      loading="lazy"
                      className="h-full w-full scale-[1.06] object-cover"
                    />
                  ) : (
                    <CosmosMark className="h-full w-full scale-[1.06]" />
                  )}
                </div>

                <div className="flex flex-col p-6 md:p-10">
                  <div className="flex items-center justify-between">
                    <span className="label">0{index + 1} / {project.kind}</span>
                    <span className="label hidden md:inline">{project.tech[0]}</span>
                  </div>

                  <h3 className="display mt-6 text-[clamp(1.9rem,3.4vw,3.2rem)]">{project.title}</h3>
                  <p className="mt-4 max-w-[40ch] text-[15px] leading-relaxed text-soft/65">
                    {project.summary}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                    {project.tech.map((tech) => (
                      <li key={tech} className="tech-chip">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
                    <button type="button" className="btn btn-primary" onClick={() => onOpen(project.slug)}>
                      Read case study
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </button>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer" className="btn">
                        Live site
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-24">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <h3 className="display text-[clamp(1.8rem,4vw,3rem)]">More builds</h3>
              <span className="label">07 projects</span>
            </div>
            <div className="mt-6 hairline" />
          </Reveal>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {otherProjects.map((project, index) => (
              <article key={project.slug} className="work-tile flex flex-col">
                <div className="work-media aspect-[16/10]">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} interface`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <CosmosMark className="h-full w-full" />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <div className="flex items-center justify-between">
                    <span className="label">0{index + 1}</span>
                    <span className="label">{project.tech[0]}</span>
                  </div>
                  <h4 className="display mt-4 text-[clamp(1.5rem,2.2vw,2rem)]">{project.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-soft/60">{project.summary}</p>

                  <div className="mt-auto flex items-center gap-5 pt-6">
                    <button
                      type="button"
                      className="label transition-colors hover:text-soft"
                      onClick={() => onOpen(project.slug)}
                    >
                      Case study
                    </button>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="label inline-flex items-center gap-1 transition-colors hover:text-soft"
                      >
                        Live
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
