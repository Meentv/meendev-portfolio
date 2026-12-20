import { useCallback, useEffect, useRef, useState } from 'react';

const INTRO_DURATION = 2400;
const EXIT_DURATION = 620;

const strip = 'MEENDEV / DEVELOP / DESIGN / DEPLOY / ';

function Track({ direction, outline = false }: { direction: 'left' | 'right'; outline?: boolean }) {
  const animation = direction === 'left' ? 'intro-track-left' : 'intro-track-right';
  return (
    <div className={`${animation} flex w-max items-center`}>
      {[0, 1].map((half) => (
        <span
          key={half}
          className={`whitespace-nowrap pr-8 text-[26vw] font-black leading-[0.8] tracking-[-0.05em] sm:text-[18vw] 2xl:text-[15vw] ${
            outline ? 'text-transparent' : 'text-violet'
          }`}
          style={outline ? { WebkitTextStroke: '2px #5B2BFF' } : undefined}
        >
          {strip.repeat(2)}
        </span>
      ))}
    </div>
  );
}

export function Intro({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const done = useRef(false);

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    setLeaving(true);
    window.setTimeout(onDone, EXIT_DURATION);
  }, [onDone]);

  useEffect(() => {
    const timer = window.setTimeout(finish, INTRO_DURATION);
    return () => window.clearTimeout(timer);
  }, [finish]);

  return (
    <div
      role="region"
      aria-label="MEENDEV introduction"
      className={`fixed inset-0 z-[100] overflow-hidden bg-cyan transition-[clip-path,transform] duration-[620ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        leaving ? 'intro-leaving pointer-events-none' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #5B2BFF 0, #5B2BFF 1px, transparent 1px, transparent 96px)',
        }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 flex -rotate-[7deg] scale-110 flex-col justify-center gap-[1.5vh]"
      >
        <Track direction="left" />
        <Track direction="right" outline />
        <Track direction="left" />
      </div>

      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-4 p-5 sm:p-8">
        <span className="inline-flex items-center bg-navy-950 px-2.5 py-1.5">
          <img src="/logo.png" alt="MEENDEV" className="h-4 w-auto" />
        </span>
        <button
          type="button"
          onClick={finish}
          className="rounded-[2px] border border-violet/50 px-3.5 py-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-violet transition-colors hover:bg-violet hover:text-cyan focus-visible:outline-violet"
        >
          Skip intro
        </button>
      </div>

      <div className="intro-logo pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center">
        <span className="inline-flex items-center bg-navy-950 px-4 py-3 shadow-[0_18px_60px_rgba(4,10,23,0.35)]">
          <img src="/logo.png" alt="" className="h-6 w-auto sm:h-8" />
        </span>
        <span className="intro-rule mt-4 block h-px w-24 bg-violet" />
        <span className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.34em] text-violet">
          Portfolio 2026
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-8">
        <div className="flex items-center justify-between gap-4 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-violet">
          <span>Alameen Ahmed</span>
          <span className="hidden sm:inline">Develop. Design. Deploy.</span>
          <span>Entering</span>
        </div>
        <div className="mt-3 h-[2px] w-full overflow-hidden bg-violet/20">
          <div className="intro-progress h-full w-full bg-violet" />
        </div>
      </div>
    </div>
  );
}
