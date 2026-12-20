import { site } from '../data/site';
import { Icon } from './Icon';

const links = [
  { href: '#work', label: 'Selected work' },
  { href: '#capabilities', label: 'What I build' },
  { href: '#about', label: 'About' },
  { href: '#community', label: 'Community' },
  { href: '#contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-ink-950">
      <div className="shell py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <img src="/logo-128.png" alt="" width={26} height={26} className="rounded" />
              <span className="text-sm font-extrabold tracking-[0.14em] text-white">MEENDEV</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-mist">
              {site.owner}, {site.location}. {site.tagline}
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-1">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-slate-300 hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-2">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-white"
            >
              Source code and technical notes
              <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-white"
            >
              LinkedIn
              <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
            </a>
            <a href={`mailto:${site.email}`} className="text-sm text-slate-300 hover:text-white">
              {site.email}
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/[0.07] pt-5 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright 2026 {site.owner}. All rights reserved.</p>
          <a href="#top" className="inline-flex items-center gap-1.5 hover:text-white">
            Back to top
            <Icon name="arrow-left" className="h-3.5 w-3.5 rotate-90" />
          </a>
        </div>
      </div>
    </footer>
  );
}
