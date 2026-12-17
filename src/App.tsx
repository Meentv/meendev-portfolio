import { lazy, Suspense, useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Journey from './components/Journey';
import Work from './components/Work';
import About from './components/About';
import Contact from './components/Contact';
import CaseStudy from './components/CaseStudy';
import { useJourneySetup } from './lib/journey';
import { usePrefersReducedMotion } from './lib/motion';
import { projects } from './data/projects';

// The 3D bundle is large, so it loads after the page shell is on screen.
const Scene = lazy(() => import('./scene/Scene'));

export default function App() {
  const reduced = usePrefersReducedMotion();
  useJourneySetup(reduced);

  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const openIndex = projects.findIndex((project) => project.slug === openSlug);
  const project = openIndex >= 0 ? projects[openIndex] : null;
  const close = useCallback(() => setOpenSlug(null), []);

  return (
    <div className="relative min-h-screen bg-obsidian text-soft">
      <a href="#work" className="skip-link">
        Skip to the work
      </a>

      <Suspense fallback={null}>
        <Scene />
      </Suspense>
      <div className="vignette" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <Nav />

      <main className="relative z-10">
        <Hero />
        <Journey />
        <Work onOpen={setOpenSlug} />
        <About />
        <Contact />
      </main>

      <AnimatePresence>
        {project && (
          <CaseStudy key={project.slug} project={project} index={openIndex} onClose={close} />
        )}
      </AnimatePresence>
    </div>
  );
}
