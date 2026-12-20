import { site } from '../data/site';
import { Icon } from './Icon';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-accent/10 blur-[120px]"
      />
      <div className="shell relative grid gap-12 pb-16 pt-14 sm:pb-24 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
        <div>
          <p className="eyebrow flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            {site.role}
          </p>
          <h1 className="mt-5 text-[2.4rem] font-semibold leading-[1.03] tracking-[-0.02em] text-white sm:text-6xl lg:text-[4.1rem]">
            I build digital products from idea to deployment.
          </h1>
          <p className="mt-6 max-w-xl text-[1rem] leading-relaxed text-mist sm:text-lg">
            I am {site.owner}, a developer focused on building useful web experiences, thoughtful
            interfaces and practical digital products.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#work" className="btn-primary">
              View selected work
              <Icon name="arrow-right" className="h-4 w-4" />
            </a>
            <a href="#contact" className="btn-ghost">
              Contact me
              <Icon name="arrow-up-right" className="h-4 w-4" />
            </a>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-2 gap-6 border-t border-white/[0.08] pt-6 text-sm">
            <div>
              <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-mist">Based in</dt>
              <dd className="mt-1.5 text-slate-200">{site.location}</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-mist">Focus</dt>
              <dd className="mt-1.5 text-slate-200">Frontend engineering, full-stack fundamentals</dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative overflow-hidden rounded-[1.4rem] border border-white/10 bg-ink-800">
            <img
              src="/images/portrait-folded-arms.webp"
              alt="Alameen Ahmed standing with folded arms in a studio portrait"
              width={720}
              height={900}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-transparent p-5 pt-16">
              <p className="text-sm font-semibold text-white">{site.owner}</p>
              <p className="mt-0.5 text-xs uppercase tracking-[0.18em] text-accent-soft">{site.tagline}</p>
            </div>
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-mist">
            <Icon name="pin" className="h-3.5 w-3.5" />
            Available for internship and junior developer opportunities
          </p>
        </div>
      </div>
    </section>
  );
}
