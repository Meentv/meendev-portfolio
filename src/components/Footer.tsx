import { site } from '../data/site';
import { Icon } from './Icon';

const links = [
  { href: '#work', label: 'Work' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#about', label: 'About' },
  { href: '#community', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950">
      <div className="shell py-10 sm:py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <img src="/logo.png" alt="MEENDEV" className="h-5 w-auto mix-blend-screen" />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-mist">
              {site.owner}, {site.location}.
              <br />
              {site.tagline}
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-slate-300 transition-colors hover:text-cyan"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-2">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-cyan"
            >
              GitHub
              <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-cyan"
            >
              LinkedIn
              <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${site.email}`}
              className="text-sm text-slate-300 transition-colors hover:text-cyan"
            >
              {site.email}
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright 2026 {site.owner}. All rights reserved.</p>
          <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan">
            Back to top
            <Icon name="arrow-left" className="h-3 w-3 rotate-90" />
          </a>
        </div>
      </div>
    </footer>
  );
}
