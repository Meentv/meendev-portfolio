import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { Project } from '../data/projects';
import CosmosMark from './CosmosMark';

type Props = {
  project: Project;
  index: number;
  onClose: () => void;
};

export default function CaseStudy({ project, index, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    restoreRef.current = document.activeElement as HTMLElement | null;
    document.body.classList.add('no-scroll');
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((node) => node.offsetParent !== null);

      if (focusable.length === 0) return;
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

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('no-scroll');
      restoreRef.current?.focus?.();
    };
  }, [onClose]);

  const titleId = `case-study-${project.slug}`;

  return (
    <motion.div
      className="fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-obsidian/93 backdrop-blur-xl sheet-scroll"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative mx-auto w-full max-w-4xl border-x border-soft/10 bg-[#0A0B11] px-5 pb-24 pt-6 md:px-12"
        initial={{ y: 34, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center justify-between">
          <span className="label">
            Case study 0{index + 1} / {project.kind}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="label flex items-center gap-2 border border-soft/20 px-3 py-2 transition-colors hover:border-soft/50 hover:text-soft"
          >
            Close
            <X size={14} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 overflow-hidden border border-soft/10">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} interface`}
              className="aspect-[16/10] w-full object-cover"
              loading="eager"
            />
          ) : (
            <CosmosMark className="aspect-[16/10] w-full" />
          )}
        </div>

        <h2 id={titleId} className="display mt-10 text-[clamp(2.2rem,5vw,4rem)]">
          {project.title}
        </h2>
        <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-soft/70">{project.summary}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {project.tech.map((tech) => (
            <span key={tech} className="tech-chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-primary">
              Visit the live site
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className="btn">
              Repository
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
          {project.availability && <span className="label">{project.availability}</span>}
        </div>

        <div className="mt-12 hairline" />

        <section className="mt-10">
          <span className="label">The idea</span>
          <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.8] text-soft/75">{project.problem}</p>
        </section>

        <section className="mt-10">
          <span className="label">The approach</span>
          <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.8] text-soft/75">{project.approach}</p>
        </section>

        <section className="mt-10">
          <span className="label">What was built</span>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {project.built.map((item) => (
              <li key={item} className="flex gap-3 border-t border-soft/10 pt-3 text-sm leading-relaxed text-soft/70">
                <span className="mt-2 h-[3px] w-[3px] shrink-0 rounded-full bg-ice" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        {project.detail && (
          <div className="mt-12 overflow-hidden border border-soft/10">
            <img
              src={project.detail}
              alt={`${project.title} in use`}
              className="w-full object-cover"
              loading="lazy"
            />
          </div>
        )}

        <div className="mt-12 hairline" />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <button type="button" onClick={onClose} className="btn">
            Back to the work
          </button>
          <a href="#contact" onClick={onClose} className="btn btn-ghost">
            Start a conversation
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
