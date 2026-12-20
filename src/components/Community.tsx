import { experience, site } from '../data/site';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

export function Community() {
  return (
    <section id="community" className="section">
      <div className="shell">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="mono text-cyan">05</span>
            <span className="h-px flex-1 bg-white/10" />
            <span className="mono text-mist">Experience</span>
          </div>
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="h2 max-w-2xl">
              Work, campus and
              <br />
              <em className="font-serif font-normal italic text-cyan">the people who keep me building.</em>
            </h2>
            <p className="lede max-w-sm">
              Product engagements, campus technology work, and a habit of showing up where builders gather.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 border-t border-white/10 pt-8 sm:mt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            {experience.map((role, index) => (
              <Reveal key={role.title} delay={index * 60} className={index > 0 ? 'pt-8' : ''}>
                <div className="grid gap-4 border-b border-white/10 pb-8 sm:grid-cols-[auto_1fr] sm:gap-6">
                  <div className="flex items-center gap-2 sm:flex-col sm:items-start">
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-cyan">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <Icon
                      name={role.title.includes('Campus') ? 'users' : 'briefcase'}
                      className="h-4 w-4 text-blue-soft"
                    />
                  </div>
                  <div>
                    <p className="mono text-[0.55rem] text-mist">{role.meta}</p>
                    <h3 className="mt-2 text-xl font-semibold text-white">{role.title}</h3>
                    <ul className="mt-3 space-y-2">
                      {role.points.map((point) => (
                        <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-mist">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={80} className="lg:col-span-4">
            <div className="border border-white/10 p-5">
              <p className="mono text-[0.55rem] text-cyan">Currently</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                Building selected projects end to end, studying Computer Science, and taking on frontend
                and UI/UX ownership within small product teams.
              </p>
              <dl className="mt-5 space-y-3 border-t border-white/10 pt-4">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="mono text-[0.5rem] text-mist">Base</dt>
                  <dd className="text-sm text-slate-200">{site.location}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="mono text-[0.5rem] text-mist">Open to</dt>
                  <dd className="text-sm text-slate-200">Junior and internship roles</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="mono text-[0.5rem] text-mist">Reply time</dt>
                  <dd className="text-sm text-slate-200">Within a day</dd>
                </div>
              </dl>
              <a href={`mailto:${site.email}`} className="btn-ghost mt-5 w-full">
                Email me
                <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
