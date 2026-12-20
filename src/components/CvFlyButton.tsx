import { useEffect, useRef, useState } from 'react';
import { cvs } from '../data/site';
import { Icon } from './Icon';

const EDGE = 14;
const TOP_SAFE = 84; // sticky header height plus breathing room
const SPEED = 30; // px per second

export function CvFlyButton() {
  const [open, setOpen] = useState(false);
  const flyRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef(false);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const el = flyRef.current;
    if (!el) return;

    let x = Math.max(EDGE, window.innerWidth - el.offsetWidth - EDGE);
    let y = Math.max(TOP_SAFE, window.innerHeight - el.offsetHeight - EDGE);
    const place = () => {
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    };
    place();

    // Reduced motion keeps the button parked in the bottom corner.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let dirX = -0.62;
    let dirY = -0.78;
    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // Pause under the pointer or keyboard focus so the button can be clicked.
      const held = openRef.current || el.matches(':hover') || el.matches(':focus-visible');

      if (!held) {
        const maxX = Math.max(EDGE, window.innerWidth - el.offsetWidth - EDGE);
        const maxY = Math.max(TOP_SAFE, window.innerHeight - el.offsetHeight - EDGE);

        x += dirX * SPEED * dt;
        y += dirY * SPEED * dt;

        if (x <= EDGE) {
          x = EDGE;
          dirX = Math.abs(dirX);
        } else if (x >= maxX) {
          x = maxX;
          dirX = -Math.abs(dirX);
        }
        if (y <= TOP_SAFE) {
          y = TOP_SAFE;
          dirY = Math.abs(dirY);
        } else if (y >= maxY) {
          y = maxY;
          dirY = -Math.abs(dirY);
        }
        place();
      }

      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const onResize = () => {
      x = Math.min(x, Math.max(EDGE, window.innerWidth - el.offsetWidth - EDGE));
      y = Math.min(y, Math.max(TOP_SAFE, window.innerHeight - el.offsetHeight - EDGE));
      place();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <>
      <button
        ref={flyRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Open CV downloads"
        className="group fixed left-0 top-0 z-[45] inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-navy-900/90 px-4 py-3 text-white shadow-[0_12px_38px_-10px_rgba(60,231,245,0.55)] backdrop-blur-md transition-colors hover:border-cyan hover:bg-navy-800"
        style={{ willChange: 'transform' }}
      >
        <span
          aria-hidden="true"
          className="cv-fly-halo pointer-events-none absolute inset-0 rounded-full border border-cyan/50"
        />
        <Icon name="download" className="h-4 w-4 text-cyan" />
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em]">CV</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-[70]">
          <button
            type="button"
            aria-label="Close CV downloads"
            onClick={() => setOpen(false)}
            className="absolute inset-0 h-full w-full cursor-default bg-navy-950/70 backdrop-blur-[2px]"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-fly-title"
            className="cv-panel-in absolute inset-x-4 bottom-4 mx-auto max-w-sm border border-cyan/25 bg-navy-900 p-5 shadow-2xl shadow-black/60"
          >
            <div className="flex items-center justify-between gap-4">
              <p id="cv-fly-title" className="mono text-[0.55rem] text-cyan">
                Download my CV
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="inline-flex h-8 w-8 items-center justify-center border border-white/15 text-slate-200 transition-colors hover:border-cyan hover:text-cyan"
              >
                <Icon name="close" className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-2.5">
              {cvs.map((cv) => (
                <a
                  key={cv.href}
                  href={cv.href}
                  download
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between gap-3 border border-white/10 px-4 py-3.5 transition-colors hover:border-cyan/60 hover:bg-white/[0.03]"
                >
                  <span>
                    <span className="block text-sm font-medium text-white">{cv.label}</span>
                    <span className="block font-mono text-[0.55rem] uppercase tracking-[0.12em] text-mist">
                      {cv.detail}
                    </span>
                  </span>
                  <Icon name="download" className="h-4 w-4 shrink-0 text-cyan" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
