import { useEffect, useRef, useState } from 'react';
import { cvs, site } from '../data/site';
import { Icon } from './Icon';

const links = [
  { href: '#work', label: 'Selected work' },
  { href: '#capabilities', label: 'What I build' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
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

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-ink-950/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5" aria-label="MEENDEV home">
          <img src="/logo-128.png" alt="" width={30} height={30} className="rounded-md" />
          <span className="flex flex-col leading-none">
            <span className="text-[0.95rem] font-extrabold tracking-[0.14em] text-white">MEENDEV</span>
            <span className="mt-1 text-[0.55rem] font-medium uppercase tracking-[0.2em] text-mist">
              Develop. Design. Deploy.
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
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
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-slate-100 transition-colors hover:border-white/35 hover:bg-white/5"
            >
              <Icon name="download" className="h-3.5 w-3.5" />
              Download CV
              <Icon name="chevron-right" className={`h-3 w-3 rotate-90 transition-transform ${cvOpen ? '-rotate-90' : ''}`} />
            </button>
            {cvOpen && (
              <div className="absolute right-0 top-[calc(100%+0.5rem)] w-72 overflow-hidden rounded-xl border border-white/10 bg-ink-800 shadow-2xl shadow-black/50">
                {cvs.map((cv) => (
                  <a
                    key={cv.href}
                    href={cv.href}
                    download
                    onClick={() => setCvOpen(false)}
                    className="flex items-start gap-3 border-b border-white/[0.06] px-4 py-3 last:border-b-0 hover:bg-white/5"
                  >
                    <Icon name="file-text" className="mt-0.5 h-4 w-4 text-accent-soft" />
                    <span>
                      <span className="block text-sm font-medium text-white">{cv.label}</span>
                      <span className="block text-xs text-mist">{cv.detail}</span>
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
          <a href={`mailto:${site.email}`} className="btn-primary px-4 py-2 text-sm">
            Hire me
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-slate-100 lg:hidden"
        >
          <Icon name={menuOpen ? 'close' : 'menu'} className="h-5 w-5" />
          <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-white/[0.07] bg-ink-900 px-5 pb-6 pt-3 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/[0.06] py-3 text-[0.95rem] text-slate-200"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-mist">CV downloads</p>
          <div className="mt-2 flex flex-col gap-2">
            {cvs.map((cv) => (
              <a
                key={cv.href}
                href={cv.href}
                download
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between rounded-lg border border-white/10 px-3 py-2.5 text-sm text-slate-100"
              >
                <span>{cv.label}</span>
                <Icon name="download" className="h-4 w-4 text-accent-soft" />
              </a>
            ))}
          </div>
          <a href={`mailto:${site.email}`} className="btn-primary mt-5 w-full">
            Email me
          </a>
        </div>
      )}
    </header>
  );
}
