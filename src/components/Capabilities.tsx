import { capabilities } from '../data/site';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

export function Capabilities() {
  return (
    <section id="capabilities" className="section border-t border-white/[0.07]">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">What I build</p>
          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="h2 max-w-xl">Frontend first, with the full stack in view.</h2>
            <p className="lede max-w-sm">
              Frontend engineering is my strongest area. The backend list is work in progress, marked
              honestly.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {capabilities.map((group, index) => (
            <Reveal key={group.title} delay={index * 50}>
              <div className="card h-full p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-accent-soft">
                    <Icon name={group.icon} className="h-4 w-4" />
                  </span>
                  <h3 className="text-base font-semibold text-white">{group.title}</h3>
                  <span
                    className={`ml-auto rounded-full px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] ${
                      group.note === 'Currently deepening'
                        ? 'bg-amber-400/10 text-amber-300'
                        : 'bg-accent/10 text-accent-soft'
                    }`}
                  >
                    {group.note}
                  </span>
                </div>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
