import { useCallback, useEffect, useRef, useState } from 'react';

const INTRO_DURATION = 2600;
const EXIT_DURATION = 700;

type BandProps = {
  phrase: string;
  direction: 'left' | 'right';
  outline?: boolean;
  size: string;
  opacity?: string;
  delay: string;
};

function Band({ phrase, direction, outline = false, size, opacity = '', delay }: BandProps) {
  return (
    <div className={`intro-band intro-band-${direction}`} style={{ animationDelay: delay }}>
      <div className={`intro-track-${direction} flex w-max items-center`}>
        {[0, 1].map((half) => (
          <span
            key={half}
            aria-hidden="true"
            className={`whitespace-nowrap pr-[0.35em] font-black leading-[0.82] tracking-[-0.04em] ${size} ${
              outline ? 'text-transparent' : 'text-violet'
            } ${opacity}`}
            style={outline ? { WebkitTextStroke: '2px #5B2BFF' } : undefined}
          >
            {phrase}
          </span>
        ))}
      </div>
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
      className={`fixed inset-0 z-[100] overflow-hidden bg-cyan transition-[clip-path,transform] duration-[700ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        leaving ? 'intro-leaving pointer-events-none' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #5B2BFF 0, #5B2BFF 1px, transparent 1px, transparent 112px)',
        }}
      />

      <div className="intro-stack absolute inset-0 flex -rotate-[7deg] scale-110 flex-col justify-center gap-[2.2vh]">
        <Band
          phrase="DEVELOP · DESIGN · DEPLOY · "
          direction="left"
          size="text-[clamp(2.4rem,10vw,7.5rem)]"
          delay="0.05s"
        />
        <Band
          phrase="MEENDEV · "
          direction="right"
          outline
          size="text-[clamp(3rem,13.5vw,10rem)]"
          delay="0.16s"
        />
        <Band
          phrase="FRONTEND · BACKEND · PRODUCT · "
          direction="left"
          size="text-[clamp(1.5rem,5.6vw,4.2rem)]"
          opacity="opacity-70"
          delay="0.27s"
        />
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
