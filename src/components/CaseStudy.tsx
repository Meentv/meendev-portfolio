import { useEffect, useRef } from 'react';
import type { Project } from '../data/site';
import { Icon } from './Icon';

type Props = {
  project: Project | null;
  onClose: () => void;
};

export function CaseStudy({ project, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
      previouslyFocused?.focus?.();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6">
      <div className="absolute inset-0 bg-navy-950/85 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border border-white/10 bg-navy-900 shadow-2xl shadow-black/70"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 p-5 sm:p-6">
          <div>
            <p className="mono text-[0.55rem] text-cyan">{project.purpose}</p>
            <h2 id="case-study-title" className="display mt-2 text-2xl sm:text-3xl">
              {project.name}
            </h2>
            <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-mist">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  project.status === 'Live' ? 'bg-cyan' : 'bg-amber-400'
                }`}
              />
              {project.status}
            </p>
          </div>
          <button
            type="button"
            ref={closeRef}
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-slate-200 transition-colors hover:border-cyan hover:text-cyan"
          >
            <Icon name="close" className="h-4 w-4" />
            <span className="sr-only">Close case study</span>
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-6">
          <p className="text-sm leading-relaxed text-slate-200">{project.summary}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-[1.7fr_0.3fr]">
            <figure>
              <img
                src={project.shots.desktop}
                alt={`${project.name} on desktop`}
                width={1440}
                height={900}
                loading="lazy"
                className="w-full border border-white/10"
              />
              <figcaption className="mt-1.5 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-mist">
                Desktop, 1440px wide
              </figcaption>
            </figure>
            <figure>
              <img
                src={project.shots.mobile}
                alt={`${project.name} on mobile`}
                width={390}
                height={844}
                loading="lazy"
                className="mx-auto w-full max-w-[150px] border border-white/10 sm:max-w-none"
              />
              <figcaption className="mt-1.5 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-mist">
                Mobile, 390px
              </figcaption>
            </figure>
          </div>

          {project.shots.detail && project.shots.detail.length > 0 && (
            <div className="mt-6">
              <h3 className="mono text-[0.55rem] text-mist">Inside the product</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {project.shots.detail.map((shot) => (
                  <figure key={shot.src}>
                    <img
                      src={shot.src}
                      alt={`${project.name} ${shot.label}`}
                      width={800}
                      height={500}
                      loading="lazy"
                      className="w-full border border-white/10"
                    />
                    <figcaption className="mt-1.5 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-mist">
                      {shot.label}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          <div className="mt-7 grid gap-6">
            <div>
              <h3 className="mono text-[0.55rem] text-mist">The problem</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">{project.caseStudy.problem}</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="mono text-[0.55rem] text-mist">Intended users</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{project.caseStudy.users}</p>
              </div>
              <div>
                <h3 className="mono text-[0.55rem] text-mist">The solution</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{project.caseStudy.solution}</p>
              </div>
            </div>

            <div>
              <h3 className="mono text-[0.55rem] text-mist">My contribution</h3>
              <ul className="mt-2 space-y-2">
                {project.caseStudy.role.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-slate-200">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mono text-[0.55rem] text-mist">Architecture and technology</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">{project.caseStudy.architecture}</p>
            </div>

            <div>
              <h3 className="mono text-[0.55rem] text-mist">Implementation decisions</h3>
              <ul className="mt-2 space-y-2">
                {project.caseStudy.decisions.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-slate-200">
                    <Icon name="chevron-right" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="mono text-[0.55rem] text-mist">Challenges</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{project.caseStudy.challenges}</p>
              </div>
              <div>
                <h3 className="mono text-[0.55rem] text-mist">Current limitations</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{project.caseStudy.limits}</p>
              </div>
            </div>

            <div>
              <h3 className="mono text-[0.55rem] text-mist">Stack</h3>
              <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-slate-300">
                {project.tech.join(' / ')}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-white/10 p-5 sm:p-6">
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary px-4 py-2.5">
            Live preview
            <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
          </a>
          <button type="button" onClick={onClose} className="btn-ghost px-4 py-2.5">
            Back to work
          </button>
        </div>
      </div>
    </div>
  );
}
