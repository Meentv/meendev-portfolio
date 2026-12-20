import { useEffect, useState } from 'react';
import { About } from './components/About';
import { Capabilities } from './components/Capabilities';
import { Community } from './components/Community';
import { Contact } from './components/Contact';
import { CvFlyButton } from './components/CvFlyButton';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Intro } from './components/Intro';
import { Nav } from './components/Nav';
import { Work } from './components/Work';

const INTRO_KEY = 'meendev-intro-v2';

function shouldSkipIntro() {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  try {
    return window.sessionStorage.getItem(INTRO_KEY) === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [introDone, setIntroDone] = useState(shouldSkipIntro);

  useEffect(() => {
    if (!introDone) document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [introDone]);

  const finishIntro = () => {
    try {
      window.sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      // Session storage may be unavailable; the intro simply shows again.
    }
    setIntroDone(true);
  };

  return (
    <>
      {!introDone && <Intro onDone={finishIntro} />}
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:bg-cyan focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.16em] focus:text-navy-950"
      >
        Skip to content
      </a>
      <div className="min-h-screen bg-navy-950">
        <Nav />
        <main>
          <Hero />
          <Work />
          <Capabilities />
          <About />
          <Community />
          <Contact />
        </main>
        <Footer />
      </div>
      <CvFlyButton />
    </>
  );
}
