import { site } from '../data/site';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

const stack = ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Three.js', 'React Router', 'Node', 'Supabase'];

function StackStrip() {
  return (
    <div className="relative mt-12 overflow-hidden border-y border-white/10 bg-navy-900/50 py-3 sm:mt-16">
      <div className="flex w-max animate-marquee-left items-center">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center" aria-hidden={half === 1 ? 'true' : undefined}>
            {stack.map((item) => (
              <span key={`${half}-${item}`} className="flex items-center">
                <span className="mono px-6 text-[0.6rem] text-mist">{item}</span>
                <span className="h-1 w-1 rounded-full bg-cyan/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-[28rem] w-[28rem] rounded-full bg-blue/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-72 h-[24rem] w-[24rem] rounded-full bg-cyan/10 blur-[140px]"
      />

      <div className="shell relative">
        <div className="flex items-center justify-between border-b border-white/10 py-3">
          <span className="mono text-mist">Portfolio 2026</span>
          <span className="mono text-mist">{site.location}</span>
        </div>

        <div className="pb-10 pt-8 sm:pb-14 sm:pt-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:gap-y-9 lg:pb-16 lg:pt-14">
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1">
            <Reveal>
              <p className="mono flex flex-wrap items-center gap-2.5 text-cyan">
                <span className="inline-block h-1.5 w-1.5 bg-cyan" />
                {site.role}
              </p>
            </Reveal>

            <Reveal delay={60}>
              <h1 className="display mt-4 max-w-3xl text-[2.05rem] sm:mt-5 sm:text-[3.1rem] lg:text-[3.9rem]">
                Interfaces
                <br />
                that hold up
                <br />
                in <em className="font-serif font-normal italic text-cyan">real use.</em>
              </h1>
            </Reveal>
          </div>

          <Reveal
            delay={140}
            className="mt-7 sm:mt-9 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:mt-0"
          >
            <figure className="relative mx-auto max-w-[26rem] lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -left-3 -top-3 h-24 w-24 border-l border-t border-cyan/60"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-24 w-24 border-b border-r border-blue/60"
              />
              <div className="relative overflow-hidden border border-white/10 bg-navy-800">
                <img
                  src="/images/portrait-folded-arms.webp"
                  alt="Alameen Ahmed standing with folded arms"
                  width={900}
                  height={1183}
                  fetchPriority="high"
                  className="h-[17.5rem] w-full object-cover object-[50%_12%] sm:h-[23rem] lg:h-[27rem]"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950/90 to-transparent" />
                <figcaption className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-white">
                    Alameen Ahmed
                  </span>
                  <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-cyan">
                    Ilorin / NG
                  </span>
                </figcaption>
              </div>
              <p className="mt-3 flex items-center gap-1.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-mist">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                Available for junior and internship roles
              </p>
            </figure>
          </Reveal>

          <div className="mt-8 sm:mt-9 lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:mt-0">
            <Reveal delay={120}>
              <p className="max-w-md text-[0.98rem] leading-relaxed text-mist sm:text-base">
                Full-stack developer in Ilorin with 2.1 years in frontend and 6 months in backend. I
                design and engineer React products, from the first sketch to the deployed build.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <a href="#work" className="btn-primary">
                  View selected work
                  <Icon name="arrow-right" className="h-3.5 w-3.5" />
                </a>
                <a href={`mailto:${site.email}`} className="btn-ghost">
                  Start a conversation
                  <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-5 sm:grid-cols-4">
                <div>
                  <dt className="mono text-[0.55rem] text-mist">Based in</dt>
                  <dd className="mt-1.5 text-sm text-slate-200">Ilorin, Nigeria</dd>
                </div>
                <div>
                  <dt className="mono text-[0.55rem] text-mist">Focus</dt>
                  <dd className="mt-1.5 text-sm text-slate-200">Frontend engineering</dd>
                </div>
                <div>
                  <dt className="mono text-[0.55rem] text-mist">Shipped</dt>
                  <dd className="mt-1.5 text-sm text-slate-200">Six projects, five live</dd>
                </div>
                <div>
                  <dt className="mono text-[0.55rem] text-mist">Status</dt>
                  <dd className="mt-1.5 flex items-center gap-1.5 text-sm text-cyan">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                    Open to work
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>

      <StackStrip />
    </section>
  );
}
