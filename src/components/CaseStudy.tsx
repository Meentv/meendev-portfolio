import { useEffect, useRef } from 'react';
import type { Project } from '../data/site';
import { Icon } from './Icon';

type Props = {
  project: Project | null;
  onClose: () => void;
};

export function CaseStudy({ project, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6">
      <div
        className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-white/10 bg-ink-900 shadow-2xl shadow-black/60 sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] p-5 sm:p-6">
          <div>
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-accent-soft">
              {project.purpose}
            </p>
            <h2 id="case-study-title" className="mt-1.5 text-2xl font-semibold tracking-tight text-white">
              {project.name}
            </h2>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-mist">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  project.status === 'Live' ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
              {project.status}
            </p>
          </div>
          <button
            type="button"
            ref={closeRef}
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-slate-200 hover:bg-white/5"
          >
            <Icon name="close" className="h-4 w-4" />
            <span className="sr-only">Close case study</span>
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-6">
          <div className="grid gap-6">
            <div>
              <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-mist">
                Context
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">{project.caseStudy.context}</p>
            </div>

            <div>
              <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-mist">
                My role
              </h3>
              <ul className="mt-2 space-y-2">
                {project.caseStudy.role.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-slate-200">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-accent-soft" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-mist">
                  The challenge
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{project.caseStudy.challenge}</p>
              </div>
              <div>
                <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-mist">
                  Current limits
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{project.caseStudy.limits}</p>
              </div>
            </div>

            <div>
              <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-mist">
                Real interface
              </h3>
              <div className="mt-3 grid gap-4 sm:grid-cols-[1.6fr_0.4fr]">
                <figure>
                  <img
                    src={project.shots.desktop}
                    alt={`${project.name} on desktop`}
                    width={1440}
                    height={900}
                    loading="lazy"
                    className="w-full rounded-lg border border-white/10"
                  />
                  <figcaption className="mt-2 text-[0.7rem] text-mist">Desktop, 1440px wide</figcaption>
                </figure>
                <figure>
                  <img
                    src={project.shots.mobile}
                    alt={`${project.name} on mobile`}
                    width={390}
                    height={844}
                    loading="lazy"
                    className="w-full rounded-lg border border-white/10"
                  />
                  <figcaption className="mt-2 text-[0.7rem] text-mist">Mobile, 390px wide</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.08] p-5 sm:p-6">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm"
          >
            Live preview
            <Icon name="arrow-up-right" className="h-4 w-4" />
          </a>
          <button type="button" onClick={onClose} className="btn-ghost text-sm">
            Back to work
          </button>
        </div>
      </div>
    </div>
  );
}
