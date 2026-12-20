import { capabilities } from '../data/site';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

export function Capabilities() {
  return (
    <section id="capabilities" className="section">
      <div className="shell">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="mono text-cyan">03</span>
            <span className="h-px flex-1 bg-white/10" />
            <span className="mono text-mist">Capabilities</span>
          </div>
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="h2 max-w-2xl">
              Frontend first,
              <br />
              <em className="font-serif font-normal italic text-cyan">full stack in view.</em>
            </h2>
            <p className="lede max-w-sm">
              A working toolkit, not a wish list. Anything still in progress is labelled as such.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 border-t border-white/10 sm:mt-14">
          {capabilities.map((group, index) => (
            <Reveal key={group.title} delay={index * 40}>
              <div className="grid gap-4 border-b border-white/10 py-6 sm:py-7 lg:grid-cols-12 lg:items-start lg:gap-8">
                <div className="flex items-start gap-4 lg:col-span-4">
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-cyan">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                      <Icon name={group.icon} className="h-4 w-4 text-blue-soft" />
                      {group.title}
                    </h3>
                    <p
                      className={`mt-1.5 font-mono text-[0.52rem] uppercase tracking-[0.14em] ${
                        group.note === 'Currently deepening' ? 'text-amber-300' : 'text-mist'
                      }`}
                    >
                      {group.note}
                    </p>
                  </div>
                </div>

                <ul className="flex flex-wrap gap-x-6 gap-y-2 lg:col-span-8 lg:pt-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-slate-300"
                    >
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
