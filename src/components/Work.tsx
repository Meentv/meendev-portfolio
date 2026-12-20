import { useState } from 'react';
import { additionalWork, projects, type Project } from '../data/site';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { CaseStudy } from './CaseStudy';

function ProjectMedia({ project }: { project: Project }) {
  return (
    <div>
      <div className="relative pb-8">
        <div className="border border-white/10 bg-navy-800">
          <div className="flex h-7 items-center gap-2 border-b border-white/10 px-3">
            <span className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
              <span className="h-1.5 w-1.5 rounded-full bg-cyan/70" />
            </span>
            <span className="ml-1 truncate font-mono text-[0.5rem] uppercase tracking-[0.14em] text-mist">
              {project.live.replace('https://', '').replace(/\/$/, '')}
            </span>
          </div>
          <img
            src={project.shots.desktop}
            alt={`${project.name} home page on desktop`}
            width={1440}
            height={900}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover object-top"
          />
        </div>

        <div className="absolute bottom-0 right-3 w-[26%] max-w-[112px] border border-white/15 bg-navy-900 shadow-2xl shadow-black/60 sm:w-[20%] sm:max-w-[104px]">
          <img
            src={project.shots.mobile}
            alt={`${project.name} on a phone screen`}
            width={390}
            height={844}
            loading="lazy"
            decoding="async"
            className="aspect-[9/19] w-full object-cover object-top"
          />
        </div>
      </div>

      {project.shots.detail && project.shots.detail.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-3">
          {project.shots.detail.map((shot) => (
            <li key={shot.src} className="w-[calc(50%-0.375rem)]">
              <div className="overflow-hidden border border-white/10 bg-navy-800">
                <img
                  src={shot.src}
                  alt={`${project.name} ${shot.label}`}
                  width={800}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
              <span className="mt-1.5 block font-mono text-[0.5rem] uppercase tracking-[0.14em] text-mist">
                {shot.label}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ProjectRow({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  const mediaFirst = index % 2 === 1;

  return (
    <article className="grid gap-8 border-t border-white/10 py-10 sm:py-14 lg:grid-cols-12 lg:gap-10">
      <div className={`lg:col-span-5 ${mediaFirst ? 'lg:order-2' : ''}`}>
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-cyan">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-mist">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                project.status === 'Live' ? 'bg-cyan' : 'bg-amber-400'
              }`}
            />
            {project.status}
          </span>
        </div>

        <h3 className="display mt-3 text-[1.9rem] sm:text-[2.4rem]">{project.name}</h3>
        <p className="mt-2 font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.14em] text-blue-soft">
          {project.purpose}
        </p>
        <p className="mt-4 text-[0.94rem] leading-relaxed text-mist">{project.summary}</p>

        <dl className="mt-6 space-y-4">
          <div>
            <dt className="mono text-[0.55rem] text-mist">My contribution</dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-slate-200">{project.contribution}</dd>
          </div>
          <div>
            <dt className="mono text-[0.55rem] text-mist">Stack</dt>
            <dd className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5">
              {project.tech.map((tech) => (
                <span key={tech} className="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-slate-300">
                  {tech}
                </span>
              ))}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-4 py-2.5"
          >
            Live preview
            <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
          </a>
          <button type="button" onClick={onOpen} className="btn-ghost px-4 py-2.5">
            Case study
            <Icon name="chevron-right" className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className={`lg:col-span-7 ${mediaFirst ? 'lg:order-1' : ''}`}>
        <ProjectMedia project={project} />
      </div>
    </article>
  );
}

export function Work() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="work" className="section">
      <div className="shell">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="mono text-cyan">02</span>
            <span className="h-px flex-1 bg-white/10" />
            <span className="mono text-mist">Selected work</span>
          </div>
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="h2 max-w-2xl">
              Shipped work,
              <br />
              <em className="font-serif font-normal italic text-cyan">not concepts.</em>
            </h2>
            <p className="lede max-w-sm">
              Six products, five of them live, each shown with the real desktop and phone interface. Open
              a case study for the build decisions behind it.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 sm:mt-14">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index % 2 === 0 ? 0 : 40}>
              <ProjectRow project={project} index={index} onOpen={() => setActive(project)} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="mono text-[0.55rem] text-mist">Additional work</p>
              {additionalWork.map((item) => (
                <div key={item.name} className="mt-2">
                  <p className="text-lg font-semibold text-white">{item.name}</p>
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
                className="btn-ghost shrink-0"
              >
                Live preview
                <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      <CaseStudy project={active} onClose={() => setActive(null)} />
    </section>
  );
}
