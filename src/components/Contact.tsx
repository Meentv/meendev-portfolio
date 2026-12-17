import { ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { contact } from '../data/projects';
import Logo from './Logo';
import Reveal from './Reveal';

const secondary = [
  { label: 'GitHub', href: contact.github, icon: Github },
  { label: 'LinkedIn', href: contact.linkedin, icon: Linkedin },
  { label: 'WhatsApp', href: contact.whatsapp, icon: MessageCircle, note: contact.whatsappLabel },
];

export default function Contact() {
  return (
    <section id="contact" className="relative px-5 pb-10 pt-24 md:px-10 md:pt-32" aria-label="Contact">
      <div className="mx-auto w-full max-w-[1680px]">
        <Reveal>
          <span className="label">06 / Contact</span>
          <h2 className="display mt-6 max-w-[14ch] text-[clamp(2.6rem,8.4vw,7rem)] uppercase leading-[0.86]">
            Have something worth building?
          </h2>
          <p className="display-italic mt-6 text-[clamp(1.6rem,3.4vw,2.6rem)] text-ice">Let&apos;s make it real.</p>
        </Reveal>

        <div className="mt-12 grid gap-10 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-7">
            <p className="max-w-[44ch] text-[15px] leading-relaxed text-soft/65">
              Email is the fastest way to reach me. Tell me what you are building, what is not working
              yet, and what you want it to feel like. I will reply with a straight answer.
            </p>

            <a
              href={`mailto:${contact.email}`}
              className="group mt-8 flex items-center justify-between gap-6 border-y border-soft/15 py-6 transition-colors hover:border-soft/40"
            >
              <span className="flex items-center gap-4">
                <Mail size={18} strokeWidth={1.5} className="text-ice" aria-hidden="true" />
                <span className="text-[clamp(1.05rem,2.2vw,1.6rem)] tracking-tight text-soft">
                  {contact.email}
                </span>
              </span>
              <ArrowUpRight
                size={22}
                strokeWidth={1.2}
                className="shrink-0 text-soft/50 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-soft"
                aria-hidden="true"
              />
            </a>

            <div className="mt-10">
              <span className="label">Elsewhere</span>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                {secondary.map(({ label, href, icon: Icon, note }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between border border-soft/12 px-4 py-3 transition-colors hover:border-soft/35 hover:bg-soft/[0.04]"
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
                        <span className="text-sm text-soft/85">{label}</span>
                      </span>
                      <span className="label hidden lg:inline">{note ?? 'Open'}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <div className="frame p-6">
              <span className="label">Availability</span>
              <p className="mt-3 text-sm leading-relaxed text-soft/70">
                Open to freelance builds, product work and frontend roles. Based in Nigeria, working
                with teams anywhere.
              </p>
              <div className="my-6 hairline" />
              <span className="label">Response</span>
              <p className="mt-3 text-sm leading-relaxed text-soft/70">
                Usually within a day. If it is urgent, WhatsApp is quicker than email.
              </p>
            </div>
          </div>
        </div>

        <footer className="mt-24">
          <div className="hairline" />
          <div className="flex flex-col gap-6 pt-6 md:flex-row md:items-center md:justify-between">
            <a href="#top" aria-label="MEENDEV, back to the top">
              <Logo className="h-6 w-auto" />
            </a>
            <p className="label">Ideas into reality.</p>
            <p className="label">© 2026 MEENDEV · Built by Alameen Ahmed</p>
          </div>
        </footer>
      </div>
    </section>
  );
}
