import { projects, site } from '../data/site';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

const previews = projects.slice(0, 3);

const toolkit = [
  {
    label: 'Daily',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'React Router', 'Git'],
  },
  {
    label: 'Working knowledge',
    items: ['Three.js', 'React Three Fiber', 'Supabase', 'PostgreSQL', 'Playwright', 'PWA'],
  },
];

export function About() {
  return (
    <section id="about" className="section">
      <div className="shell">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="mono text-cyan">04</span>
            <span className="h-px flex-1 bg-white/10" />
            <span className="mono text-mist">About</span>
          </div>
          <h2 className="h2 mt-6 max-w-3xl">
            I like the problem
            <br />
            <em className="font-serif font-normal italic text-cyan">before the build.</em>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <figure className="relative">
              <div
                aria-hidden="true"
                className="absolute -left-3 -top-3 h-20 w-20 border-l border-t border-cyan/60"
              />
              <div className="relative overflow-hidden border border-white/10 bg-navy-800">
                <img
                  src="/images/portrait-folded-arms.webp"
                  alt="Alameen Ahmed standing with folded arms"
                  width={900}
                  height={1183}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-3 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-mist">
                <span>{site.owner}, Ilorin</span>
                <span className="text-cyan">{site.tagline}</span>
              </figcaption>
            </figure>

            <div className="mt-6 border border-white/10 p-5">
              <div className="flex items-center gap-2 text-cyan">
                <Icon name="graduation-cap" className="h-4 w-4" />
                <span className="mono text-[0.55rem]">Education</span>
              </div>
              <p className="mt-3 text-sm font-semibold text-white">B.Sc. Computer Science</p>
              <p className="mt-1 text-sm text-mist">Al-Hikmah University, Ilorin</p>
              <p className="mt-2 font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.12em] text-mist">
                2025 to 2029 expected / 200 level / CGPA 3.57 of 5.00
              </p>
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-7">
            <div className="space-y-4 text-[0.98rem] leading-relaxed text-slate-200">
              <p>
                I am {site.owner}, a full-stack developer and problem solver from Ilorin, Kwara State. I
                care about how an interface feels in the hand: the spacing, the speed, the moment a
                product stops feeling like software and starts feeling obvious.
              </p>
              <p>
                Most of what I know comes from shipping things people can open in a browser: an astronomy
                atlas, a chess app that installs on a phone, a property platform, a revision workspace for
                university students. Each one taught me something the last one could not.
              </p>
              <p>
                I study Computer Science at Al-Hikmah University, Ilorin, and work with other developers on
                product engagements where I take frontend and UI/UX ownership. Frontend is my strongest
                ground at 2.1 years, with 6 months of backend work behind me, and I am deepening that side
                in public through the projects on this page.
              </p>
            </div>

            <blockquote className="mt-8 border-l-2 border-cyan pl-5">
              <p className="font-serif text-2xl italic leading-snug text-white sm:text-3xl">
                Understand the problem before choosing the build.
              </p>
              <footer className="mono mt-3 text-[0.55rem] text-mist">Working principle</footer>
            </blockquote>

            <div className="mt-8 grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
              {toolkit.map((group) => (
                <div key={group.label}>
                  <p className="mono text-[0.55rem] text-cyan">{group.label}</p>
                  <ul className="mt-3 space-y-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="text-sm text-slate-300">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="link-quiet">
                GitHub
                <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="link-quiet">
                LinkedIn
                <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-14 sm:mt-20">
          <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="text-lg font-semibold text-white">Project previews</h3>
            <a href="#work" className="link-quiet text-xs">
              See all six
              <Icon name="arrow-right" className="h-3.5 w-3.5" />
            </a>
          </div>

          <ul className="mt-6 grid gap-5 sm:grid-cols-3">
            {previews.map((project, index) => (
              <li key={project.slug} className="border border-white/10 bg-navy-900/40">
                <div className="relative p-3 pb-8">
                  <img
                    src={project.shots.desktop}
                    alt={`${project.name} desktop preview`}
                    width={1440}
                    height={900}
                    loading="lazy"
                    className="aspect-[16/10] w-full border border-white/10 object-cover object-top"
                  />
                  <img
                    src={project.shots.mobile}
                    alt={`${project.name} mobile preview`}
                    width={390}
                    height={844}
                    loading="lazy"
                    className="absolute bottom-0 right-4 w-[22%] border border-white/20 bg-navy-950 shadow-xl shadow-black/60"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-white/10 px-3 py-2.5">
                  <span className="text-sm text-slate-200">{project.name}</span>
                  <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-cyan">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-14 sm:mt-20">
          <div className="flex items-center gap-4">
            <span className="h-px flex-1 bg-white/10" />
            <span className="mono text-mist">Beyond the build</span>
            <span className="h-px flex-1 bg-white/10" />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-3">
                <img
                  src="/images/summit-1.webp"
                  alt="Stage and audience at Kwara AI Summit 2.0 in Ilorin"
                  width={900}
                  height={675}
                  loading="lazy"
                  className="aspect-[4/3] w-full border border-white/10 object-cover"
                />
                <img
                  src="/images/summit-2.webp"
                  alt="Talk slide at Kwara AI Summit 2.0"
                  width={900}
                  height={675}
                  loading="lazy"
                  className="aspect-[4/3] w-full border border-white/10 object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-cyan">
                  Kwara AI Summit 2.0
                </p>
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-mist">
                  Ilorin / December 2026
                </p>
              </div>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-mist">
                Two days of talks and demos on applied AI. I attended as a participant, not as a speaker,
                organiser or sponsor. The useful reminder was that most of the work is understanding people,
                not only models.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full border border-white/10 bg-navy-900/40">
                <img
                  src="/images/inspiration-1.webp"
                  alt="Poster of Mark Zuckerberg with the line, the biggest risk is not taking any risk"
                  width={736}
                  height={920}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
                <div className="p-5">
                  <p className="mono text-[0.55rem] text-cyan">Personal inspiration</p>
                  <p className="mt-2 font-serif text-xl italic leading-snug text-white">
                    The biggest risk is not taking any risk.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-mist">
                    Mark Zuckerberg is a personal reference for founder level persistence: start before you
                    feel ready, ship, learn from real users, keep going.
                  </p>
                  <p className="mt-2 font-mono text-[0.5rem] uppercase leading-relaxed tracking-[0.14em] text-mist/70">
                    No affiliation, endorsement or association
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
