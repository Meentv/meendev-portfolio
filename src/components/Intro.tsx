import { useCallback, useEffect, useRef, useState } from 'react';

const INTRO_DURATION = 2800;
const EXIT_DURATION = 520;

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
      className={`fixed inset-0 z-[100] overflow-hidden bg-cyan transition-all duration-500 ${
        leaving ? 'pointer-events-none scale-[1.04] opacity-0' : 'opacity-100'
      }`}
      role="presentation"
    >
      <div className="absolute inset-0 flex flex-col">
        <div className="flex items-center justify-between px-5 pt-6 sm:px-8">
          <span className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-violet">
            Loading
          </span>
          <button
            type="button"
            onClick={finish}
            className="rounded-full border border-violet/40 px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-violet transition-colors hover:bg-violet hover:text-cyan focus-visible:outline-violet"
          >
            Skip intro
          </button>
        </div>

        <div className="relative flex flex-1 items-center justify-center">
          <div className="intro-track relative w-full select-none px-4">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 block text-center text-[19vw] font-black leading-[0.8] tracking-[-0.06em] text-transparent sm:text-[15vw]"
              style={{ WebkitTextStroke: '2px rgba(109,40,217,0.55)' }}
            >
              MEENDEV
            </span>
            <span className="relative block text-center text-[19vw] font-black leading-[0.8] tracking-[-0.06em] text-violet sm:text-[15vw]">
              MEENDEV
            </span>
          </div>
        </div>

        <div className="px-5 pb-8 sm:px-8">
          <p className="mb-4 text-center text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-violet/80">
            Develop. Design. Deploy.
          </p>
          <div className="mx-auto h-[3px] w-full max-w-md overflow-hidden rounded-full bg-violet/20">
            <div className="intro-bar h-full w-full origin-left rounded-full bg-violet" />
          </div>
        </div>
      </div>
    </div>
  );
}
