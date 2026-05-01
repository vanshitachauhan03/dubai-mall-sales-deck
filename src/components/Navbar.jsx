import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navSections } from '../data/content';

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mode, setMode] = useState('explore'); // explore | leasing | events

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const modes = [
    { key: 'explore', label: 'Explore' },
    { key: 'leasing', label: 'Leasing' },
    { key: 'events', label: 'Events' },
  ];

  return (
    <>
      {/* Main Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 2, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-4' : 'py-6'
        }`}
      >
        <div
          className={`mx-6 flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? 'glass-card px-6 py-3 rounded-sm'
              : 'px-0'
          }`}
        >
          {/* Logo */}
          <button
            onClick={() => scrollTo('hero')}
            className="flex flex-col items-start group"
          >
            <span className="font-display text-lg font-light tracking-[0.15em] text-sand group-hover:text-gold-400 transition-colors duration-300">
              THE DUBAI MALL
            </span>
            <span className="font-mono text-[9px] tracking-[0.4em] text-gold-500 uppercase">
              Partner Experience
            </span>
          </button>

          {/* Center: Section dots indicator */}
          <div className="hidden lg:flex items-center gap-1.5">
            {navSections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollTo(section.id)}
                className="group relative px-2 py-1"
              >
                <div
                  className={`h-px transition-all duration-500 ${
                    activeSection === section.id
                      ? 'w-6 bg-gold-400'
                      : 'w-2 bg-sand/30 group-hover:bg-sand/60 group-hover:w-4'
                  }`}
                />
                <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-widest text-sand/0 group-hover:text-sand/60 transition-all duration-300 whitespace-nowrap uppercase">
                  {section.label}
                </span>
              </button>
            ))}
          </div>

          {/* Right: Mode toggle + Menu */}
          <div className="flex items-center gap-4">
            {/* Mode Toggle */}
            <div className="hidden md:flex items-center gap-0 glass-card rounded-sm overflow-hidden">
              {modes.map((m) => (
                <button
                  key={m.key}
                  onClick={() => {
                    setMode(m.key);
                    if (m.key === 'leasing') scrollTo('leasing');
                    if (m.key === 'events') scrollTo('events');
                  }}
                  className={`px-4 py-2 font-mono text-[10px] tracking-[0.2em] uppercase transition-all duration-300 ${
                    mode === m.key
                      ? 'bg-gold-500 text-obsidian'
                      : 'text-sand/50 hover:text-sand/80'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex flex-col gap-1.5 p-1 group"
              aria-label="Menu"
            >
              <span className={`block h-px w-6 bg-sand transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-px w-4 bg-gold-500 transition-all duration-300 group-hover:w-6 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-px w-6 bg-sand transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Full-screen menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-obsidian flex flex-col"
          >
            {/* Decorative */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 left-0 w-px h-full bg-gold-500" style={{ left: '10%' }} />
              <div className="absolute top-0 left-0 w-px h-full bg-gold-500" style={{ left: '90%' }} />
            </div>

            <div className="flex-1 flex flex-col justify-center px-12 lg:px-24">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } } }}
                className="space-y-2"
              >
                {navSections.map((section, i) => (
                  <motion.div
                    key={section.id}
                    variants={{
                      hidden: { opacity: 0, x: -40 },
                      visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
                    }}
                  >
                    <button
                      onClick={() => scrollTo(section.id)}
                      className="group flex items-baseline gap-6 py-3 w-full text-left"
                    >
                      <span className="font-mono text-[10px] text-gold-500/60 w-6">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-5xl lg:text-7xl font-light text-sand/80 group-hover:text-sand transition-colors duration-300 leading-none">
                        {section.label}
                      </span>
                      <span className="h-px flex-1 bg-sand/10 group-hover:bg-gold-500/40 transition-colors duration-500 self-center ml-4 hidden lg:block" />
                    </button>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Bottom bar */}
            <div className="px-12 lg:px-24 py-8 border-t border-sand/10 flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] tracking-widest text-sand/40 uppercase">Enquiries</p>
                <p className="font-sans text-sm text-sand/70 mt-1">partnerships@thedubaimall.com</p>
              </div>
              <div className="flex gap-6">
                <span className="font-mono text-[10px] tracking-widest text-sand/40 uppercase hover:text-gold-400 cursor-pointer transition-colors">Instagram</span>
                <span className="font-mono text-[10px] tracking-widest text-sand/40 uppercase hover:text-gold-400 cursor-pointer transition-colors">LinkedIn</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section jump - floating side nav */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-3">
        {navSections.map((section) => (
          <button
            key={section.id}
            onClick={() => scrollTo(section.id)}
            title={section.label}
            className="group relative flex items-center"
          >
            <span className="absolute right-6 font-mono text-[9px] tracking-widest text-sand/0 group-hover:text-sand/60 uppercase transition-all duration-300 whitespace-nowrap">
              {section.label}
            </span>
            <div
              className={`rounded-full transition-all duration-500 ${
                activeSection === section.id
                  ? 'w-1 h-5 bg-gold-400'
                  : 'w-1 h-1 bg-sand/30 group-hover:bg-sand/60 group-hover:h-3'
              }`}
            />
          </button>
        ))}
      </div>
    </>
  );
}
