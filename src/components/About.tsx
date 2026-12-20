import { projects, site } from '../data/site';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

const strip = projects.slice(0, 3);

export function About() {
  return (
    <section id="about" className="section border-t border-white/[0.07]">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">About me</p>
          <h2 className="h2 mt-3 max-w-2xl">I like understanding the problem before choosing the build.</h2>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <Reveal className="order-2 lg:order-1">
            <div className="space-y-4 text-[0.98rem] leading-relaxed text-slate-200">
              <p>
                I am {site.owner}, a developer and problem solver interested in building useful digital
                products. I work across frontend interfaces, application logic and data integrations, and I
                enjoy understanding the problem behind a product before deciding how to build it.
              </p>
              <p>
                My strongest experience is in frontend development, and I am continuing to deepen my backend
                engineering skills through practical projects. Most of what I know comes from shipping
                things people can open in a browser: an astronomy atlas, a chess app that installs on a
                phone, a property browsing platform, a university revision workspace.
              </p>
              <p>
                I am studying Computer Science at Al-Hikmah University in Ilorin, and I work with other
                developers on product engagements where I take frontend and UI/UX ownership.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="card p-5">
                <div className="flex items-center gap-2 text-accent-soft">
                  <Icon name="graduation-cap" className="h-4 w-4" />
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.16em]">Education</span>
                </div>
                <p className="mt-3 text-sm font-semibold text-white">B.Sc. Computer Science</p>
                <p className="mt-1 text-sm text-mist">Al-Hikmah University, Ilorin</p>
                <p className="mt-2 text-xs text-mist">2025 to 2029 expected. 200 level, CGPA 3.57/5.00.</p>
              </div>
              <div className="card p-5">
                <div className="flex items-center gap-2 text-accent-soft">
                  <Icon name="link" className="h-4 w-4" />
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.16em]">Profiles</span>
                </div>
                <div className="mt-3 flex flex-col gap-2">
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-slate-200 underline decoration-white/20 underline-offset-4 hover:decoration-accent-soft"
                  >
                    GitHub, github.com/Meentv
                    <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-slate-200 underline decoration-white/20 underline-offset-4 hover:decoration-accent-soft"
                  >
                    LinkedIn, Alameen Ahmed
                    <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                  </a>
                </div>
                <p className="mt-3 text-xs text-mist">
                  Source code and technical notes live on the GitHub profile.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="order-1 lg:order-2" delay={80}>
            <div className="overflow-hidden rounded-[1.4rem] border border-white/10 bg-ink-800">
              <img
                src="/images/portrait-studio.webp"
                alt="Alameen Ahmed in a studio portrait"
                width={720}
                height={900}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-mist">
              {site.owner}, Ilorin. {site.tagline}
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-12">
          <div className="rounded-2xl border border-white/[0.08] bg-ink-800/40 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-200">
                A closer look at what I build
              </h3>
              <a
                href="#work"
                className="hidden items-center gap-1 text-xs font-semibold text-accent-soft hover:text-white sm:inline-flex"
              >
                All work
                <Icon name="arrow-right" className="h-3.5 w-3.5" />
              </a>
            </div>
            <ul className="mt-4 grid gap-4 sm:grid-cols-3">
              {strip.map((project) => (
                <li key={project.slug} className="flex items-center gap-3">
                  <img
                    src={project.shots.desktop}
                    alt={`${project.name} desktop preview`}
                    width={1440}
                    height={900}
                    loading="lazy"
                    className="h-16 w-full max-w-[120px] rounded-md border border-white/10 object-cover object-top"
                  />
                  <img
                    src={project.shots.mobile}
                    alt={`${project.name} mobile preview`}
                    width={390}
                    height={844}
                    loading="lazy"
                    className="h-16 w-9 shrink-0 rounded-md border border-white/10 object-cover object-top"
                  />
                  <span className="text-xs text-mist">{project.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
