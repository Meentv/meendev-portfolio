import { useState } from 'react';
import { additionalWork, projects, type Project } from '../data/site';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { CaseStudy } from './CaseStudy';

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-800/60">
      <div className="relative aspect-[16/10] overflow-hidden bg-ink-700">
        <img
          src={project.shots.desktop}
          alt={`${project.name} home page on desktop`}
          width={1440}
          height={900}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink-950/85 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-slate-100 backdrop-blur">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              project.status === 'Live' ? 'bg-emerald-400' : 'bg-amber-400'
            }`}
          />
          {project.status}
        </span>
        <div className="absolute bottom-3 right-3 hidden w-[21%] max-w-[92px] overflow-hidden rounded-[0.45rem] border-2 border-ink-950 shadow-xl shadow-black/50 sm:block">
          <img
            src={project.shots.mobile}
            alt={`${project.name} on a phone screen`}
            width={390}
            height={844}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-accent-soft">
          {project.purpose}
        </p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">{project.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-mist">{project.summary}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${project.name} technologies`}>
          {project.tech.map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-center gap-3 pt-1">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-accent-soft"
          >
            Live preview
            <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={onOpen}
            className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-white/35 hover:bg-white/5"
          >
            Case study
            <Icon name="chevron-right" className="h-3 w-3" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="work" className="section border-t border-white/[0.07]">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Selected work</p>
          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="h2 max-w-2xl">Products built, shipped and still being improved.</h2>
            <p className="lede max-w-sm">
              Six projects, with the real interface on desktop and on a phone. Every status label
              reflects the current deployment.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index % 2 === 0 ? 0 : 60}>
              <ProjectCard project={project} onOpen={() => setActive(project)} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <div className="flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-ink-800/40 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-mist">
                Additional work
              </p>
              {additionalWork.map((item) => (
                <div key={item.name} className="mt-2">
                  <p className="text-base font-semibold text-white">{item.name}</p>
                  <p className="mt-1 max-w-xl text-sm text-mist">{item.detail}</p>
                </div>
              ))}
            </div>
            {additionalWork.map((item) => (
              <a
                key={item.live}
                href={item.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost shrink-0 text-sm"
              >
                Live preview
                <Icon name="arrow-up-right" className="h-4 w-4" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      <CaseStudy project={active} onClose={() => setActive(null)} />
    </section>
  );
}
