import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import VideoBlock from './components/VideoBlock';
import Retail from './sections/Retail';
import Luxury from './sections/Luxury';
import Dining from './sections/Dining';
import Entertainment from './sections/Entertainment';
import Events from './sections/Events';
import Leasing from './sections/Leasing';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import LoadingScreen from './components/LoadingScreen';

// Section tracker hook
function useSectionTracker(id) {
  const { ref, inView } = useInView({ threshold: 0.3 });
  return { ref, inView, id };
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');

  const sections = [
    useSectionTracker('hero'),
    useSectionTracker('why'),
    useSectionTracker('retail'),
    useSectionTracker('luxury'),
    useSectionTracker('dining'),
    useSectionTracker('entertainment'),
    useSectionTracker('events'),
    useSectionTracker('leasing'),
  ];

  useEffect(() => {
    const visible = sections.find(s => s.inView);
    if (visible) setActiveSection(visible.id);
  }, [sections.map(s => s.inView).join(',')]);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <LoadingScreen onComplete={() => setTimeout(() => setLoading(false), 300)} />
        )}
      </AnimatePresence>

      {!loading && (
        <>
          <Cursor />
          <Navbar activeSection={activeSection} />

          <main>
            <div ref={sections[0].ref}>
              <Hero />
            </div>

            <div ref={sections[1].ref}>
              <Stats />
            </div>

            <VideoBlock />

            <div ref={sections[2].ref}>
              <Retail />
            </div>

            <div ref={sections[3].ref}>
              <Luxury />
            </div>

            <div ref={sections[4].ref}>
              <Dining />
            </div>

            <div ref={sections[5].ref}>
              <Entertainment />
            </div>

            <div ref={sections[6].ref}>
              <Events />
            </div>

            <div ref={sections[7].ref}>
              <Leasing />
            </div>
          </main>

          <Footer />
        </>
      )}
    </>
  );
}
