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
    <section id="contact" className="section">
      <div className="shell">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="mono text-cyan">06</span>
            <span className="h-px flex-1 bg-white/10" />
            <span className="mono text-mist">Contact</span>
          </div>

          <h2 className="display mt-6 text-[2.3rem] leading-[0.98] sm:text-[3.6rem]">
            Let us build something
            <br />
            <em className="font-serif font-normal italic text-cyan">worth using.</em>
          </h2>

          <p className="mt-5 max-w-lg text-[0.98rem] leading-relaxed text-mist">
            I am open to internship and junior developer roles, and to product work where the frontend
            needs real care. Email or WhatsApp reaches me fastest.
          </p>

          <a
            href={`mailto:${site.email}`}
            className="group mt-7 inline-flex items-center gap-3 border-b border-white/20 pb-2 text-lg text-white transition-colors hover:border-cyan hover:text-cyan sm:text-2xl"
          >
            {site.email}
            <Icon
              name="arrow-up-right"
              className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </Reveal>

        <div className="mt-10 grid gap-10 border-t border-white/10 pt-8 sm:mt-14 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <ul className="border-t border-white/10">
              {channels.map((channel) => (
                <li key={channel.label} className="border-b border-white/10">
                  <a
                    href={channel.href}
                    {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-center gap-4 py-4"
                  >
                    <span className="mono w-20 shrink-0 text-[0.52rem] text-mist">{channel.label}</span>
                    <span className="min-w-0 flex-1 break-words text-sm text-slate-100 transition-colors group-hover:text-cyan sm:text-base">
                      {channel.value}
                    </span>
                    <Icon
                      name="arrow-up-right"
                      className="h-4 w-4 shrink-0 text-mist transition-colors group-hover:text-cyan"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-5">
            <p className="mono text-[0.55rem] text-cyan">Download my CV</p>
            <div className="mt-3 flex flex-col gap-2.5">
              {cvs.map((cv) => (
                <a
                  key={cv.href}
                  href={cv.href}
                  download
                  className="group flex items-center justify-between gap-3 border border-white/10 px-4 py-3.5 transition-colors hover:border-cyan/60 hover:bg-white/[0.03]"
                >
                  <span>
                    <span className="block text-sm font-medium text-white">{cv.label}</span>
                    <span className="block font-mono text-[0.55rem] uppercase tracking-[0.12em] text-mist">
                      {cv.detail}
                    </span>
                  </span>
                  <Icon name="download" className="h-4 w-4 text-cyan" />
                </a>
              ))}
            </div>

            <div className="mt-5 border border-white/10 bg-navy-900/40 p-4">
              <p className="flex items-center gap-2 text-sm text-slate-200">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                Available for junior and internship roles
              </p>
              <p className="mt-1.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-mist">
                {site.location} / remote friendly
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
