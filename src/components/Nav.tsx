import { useEffect, useRef, useState } from 'react';
import { cvs, site } from '../data/site';
import { Icon } from './Icon';

const links = [
  { href: '#work', label: 'Work', index: '01' },
  { href: '#capabilities', label: 'Capabilities', index: '02' },
  { href: '#about', label: 'About', index: '03' },
  { href: '#community', label: 'Experience', index: '04' },
  { href: '#contact', label: 'Contact', index: '05' },
];

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const cvRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cvOpen) return;
    const onPointer = (event: MouseEvent) => {
      if (cvRef.current && !cvRef.current.contains(event.target as Node)) setCvOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCvOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [cvOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.09] bg-navy-950/90 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3" aria-label="MEENDEV home">
          <img src="/logo.png" alt="MEENDEV" className="h-[17px] w-auto mix-blend-screen" />
          <span className="hidden font-mono text-[0.55rem] uppercase tracking-[0.22em] text-mist sm:inline">
            Portfolio 2026
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-slate-300 transition-colors hover:text-cyan"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <div className="relative" ref={cvRef}>
            <button
              type="button"
              onClick={() => setCvOpen((open) => !open)}
              aria-expanded={cvOpen}
              aria-haspopup="true"
              className="inline-flex items-center gap-2 border border-white/15 px-3.5 py-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-slate-100 transition-colors hover:border-cyan hover:text-cyan"
            >
              <Icon name="download" className="h-3 w-3" />
              CV
              <Icon
                name="chevron-right"
                className={`h-3 w-3 rotate-90 transition-transform ${cvOpen ? '-rotate-90' : ''}`}
              />
            </button>
            {cvOpen && (
              <div className="absolute right-0 top-[calc(100%+0.5rem)] w-72 border border-white/10 bg-navy-900 shadow-2xl shadow-black/50">
                {cvs.map((cv) => (
                  <a
                    key={cv.href}
                    href={cv.href}
                    download
                    onClick={() => setCvOpen(false)}
                    className="flex items-start gap-3 border-b border-white/[0.07] px-4 py-3 last:border-b-0 hover:bg-white/5"
                  >
                    <Icon name="file-text" className="mt-0.5 h-4 w-4 text-cyan" />
                    <span>
                      <span className="block text-sm font-medium text-white">{cv.label}</span>
                      <span className="block text-xs text-mist">{cv.detail}</span>
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
          <a href={`mailto:${site.email}`} className="btn-primary px-4 py-2">
            Hire me
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-slate-100 transition-colors hover:border-cyan hover:text-cyan lg:hidden"
        >
          <Icon name={menuOpen ? 'close' : 'menu'} className="h-5 w-5" />
          <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-white/[0.06]">
        <div
          className="h-full origin-left bg-cyan transition-transform duration-150"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-white/[0.09] bg-navy-950 lg:hidden">
          <div className="shell py-5">
            <nav aria-label="Mobile" className="flex flex-col">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline gap-4 border-b border-white/[0.07] py-3.5"
                >
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-cyan">
                    {link.index}
                  </span>
                  <span className="text-2xl font-semibold tracking-tight text-white">{link.label}</span>
                </a>
              ))}
            </nav>

            <p className="mono mt-5 text-mist">CV downloads</p>
            <div className="mt-2 flex flex-col gap-2">
              {cvs.map((cv) => (
                <a
                  key={cv.href}
                  href={cv.href}
                  download
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between border border-white/10 px-3 py-2.5 text-sm text-slate-100"
                >
                  <span>
                    <span className="block">{cv.label}</span>
                    <span className="block font-mono text-[0.5rem] uppercase tracking-[0.14em] text-mist">
                      {cv.detail}
                    </span>
                  </span>
                  <Icon name="download" className="h-4 w-4 text-cyan" />
                </a>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <a href={`mailto:${site.email}`} className="btn-primary w-full">
                Email me
              </a>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost w-full"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
