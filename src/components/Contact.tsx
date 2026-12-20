import { cvs, site } from '../data/site';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

const channels = [
  {
    icon: 'mail',
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
    external: false,
  },
  {
    icon: 'message-circle',
    label: 'WhatsApp',
    value: site.phoneDisplay,
    href: site.whatsapp,
    external: true,
  },
  {
    icon: 'user',
    label: 'GitHub',
    value: 'github.com/Meentv',
    href: site.github,
    external: true,
  },
  {
    icon: 'link',
    label: 'LinkedIn',
    value: 'linkedin.com/in/alameen-ahmed',
    href: site.linkedin,
    external: true,
  },
];

export function Contact() {
  return (
    <section id="contact" className="section border-t border-white/[0.07]">
      <div className="shell">
        <Reveal>
          <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-b from-ink-800/80 to-ink-900/40 p-6 sm:p-10">
            <p className="eyebrow">Contact</p>
            <h2 className="h2 mt-3 max-w-2xl">Have something to build? Let us talk about it.</h2>
            <p className="lede mt-4 max-w-xl">
              Email or WhatsApp reach me fastest. I am open to internship and junior developer roles,
              and to product work where the frontend needs real care.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {channels.map((channel) => (
                <li key={channel.label} className="min-w-0">
                  <a
                    href={channel.href}
                    {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-ink-950/40 px-4 py-3.5 transition-colors hover:border-white/25 hover:bg-white/5"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-accent-soft">
                      <Icon name={channel.icon} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-mist">
                        {channel.label}
                      </span>
                      <span className="block break-words text-sm text-slate-100">{channel.value}</span>
                    </span>
                    <Icon name="arrow-up-right" className="ml-auto h-4 w-4 shrink-0 text-mist" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-mist">
                Download my CV
              </p>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                {cvs.map((cv) => (
                  <a
                    key={cv.href}
                    href={cv.href}
                    download
                    className="flex flex-1 items-center justify-between gap-3 rounded-xl border border-white/10 px-4 py-3 text-sm text-slate-100 transition-colors hover:border-white/25 hover:bg-white/5"
                  >
                    <span>
                      <span className="block font-medium">{cv.label}</span>
                      <span className="block text-xs text-mist">{cv.detail}</span>
                    </span>
                    <Icon name="download" className="h-4 w-4 text-accent-soft" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
