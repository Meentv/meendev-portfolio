import { experience } from '../data/site';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

export function Community() {
  return (
    <section id="community" className="section border-t border-white/[0.07]">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Experience and community</p>
          <h2 className="h2 mt-3 max-w-2xl">Work, campus and the people who keep me building.</h2>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <Reveal>
            <div className="space-y-6">
              {experience.map((role) => (
                <div key={role.title} className="border-l border-white/10 pl-5">
                  <div className="flex items-center gap-2 text-accent-soft">
                    <Icon name={role.title.includes('Campus') ? 'users' : 'briefcase'} className="h-4 w-4" />
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em]">{role.meta}</p>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-white">{role.title}</h3>
                  <ul className="mt-3 space-y-2">
                    {role.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-mist">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="card overflow-hidden">
              <div className="grid grid-cols-2 gap-px bg-white/[0.08]">
                <img
                  src="/images/summit-1.webp"
                  alt="Stage and audience at Kwara AI Summit 2.0 in Ilorin"
                  width={900}
                  height={1200}
                  loading="lazy"
                  className="h-44 w-full object-cover sm:h-56"
                />
                <img
                  src="/images/summit-2.webp"
                  alt="Keynote presentation screen at Kwara AI Summit 2.0"
                  width={900}
                  height={1200}
                  loading="lazy"
                  className="h-44 w-full object-cover sm:h-56"
                />
              </div>
              <div className="p-5">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-accent-soft">
                  Beyond the code
                </p>
                <h3 className="mt-2 text-lg font-semibold text-white">Kwara AI Summit 2.0</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  Attended Kwara AI Summit 2.0, Ilorin, December 2026. Two days of talks and demos on
                  applied AI, and a useful reminder of how much of the work is understanding people.
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-[0.9fr_1.1fr] sm:items-center">
              <img
                src="/images/inspiration-1.webp"
                alt="Reference photograph kept as personal inspiration"
                width={800}
                height={800}
                loading="lazy"
                className="h-32 w-full rounded-xl border border-white/10 object-cover sm:h-36"
              />
              <div>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-mist">
                  Founder inspiration
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  I am inspired by founders who keep building, learning and turning early ideas into
                  products people can use. That is the habit I want to keep.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
