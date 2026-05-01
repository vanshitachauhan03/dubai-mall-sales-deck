import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { entertainmentAttractions } from '../data/content';
import { staggerContainer, fadeUp, viewport } from '../hooks/useScrollAnimation';

export default function Entertainment() {
  const [active, setActive] = useState(0);
  const current = entertainmentAttractions[active];

  return (
    <section id="entertainment" className="relative bg-obsidian overflow-hidden">
      {/* Header */}
      <div className="container mx-auto px-8 lg:px-16 pt-32 lg:pt-48 pb-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <div className="h-px w-8 bg-gold-500" />
            <span className="section-label">Entertainment</span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h2
              variants={{
                hidden: { y: '110%' },
                visible: { y: '0%', transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="font-display font-light text-5xl lg:text-7xl xl:text-8xl leading-[0.92] text-sand"
            >
              Beyond retail.
              <em className="gold-gradient not-italic"> Beyond imagination.</em>
            </motion.h2>
          </div>

          <motion.p variants={fadeUp} className="mt-6 font-sans font-light text-sand/40 text-lg max-w-2xl leading-relaxed">
            Dubai Mall is the world's foremost entertainment destination. Seven world-class attractions under one roof drive repeat visits and extended dwell time.
          </motion.p>
        </motion.div>
      </div>

      {/* Attraction selector */}
      <div className="container mx-auto px-8 lg:px-16 mb-8">
        <div className="flex gap-2 overflow-x-auto horizontal-scroll pb-2">
          {entertainmentAttractions.map((a, i) => (
            <button
              key={a.id}
              onClick={() => setActive(i)}
              className={`flex-shrink-0 px-6 py-3 font-mono text-[10px] tracking-[0.2em] uppercase transition-all duration-300 ${
                active === i
                  ? 'bg-gold-500 text-obsidian'
                  : 'glass-card text-sand/50 hover:text-sand/80'
              }`}
            >
              {a.title}
            </button>
          ))}
        </div>
      </div>

      {/* Main attraction display */}
      <div className="relative" style={{ height: '70vh', minHeight: '500px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover"
              style={{ filter: 'brightness(0.5) saturate(0.85)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Content overlay */}
        <div className="absolute inset-0 container mx-auto px-8 lg:px-16 flex flex-col justify-end pb-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end"
            >
              <div>
                <div
                  className="font-mono text-[9px] tracking-[0.3em] uppercase mb-3"
                  style={{ color: current.accentColor }}
                >
                  World-Class Attraction
                </div>
                <h3 className="font-display text-5xl lg:text-7xl font-light text-sand mb-2 leading-[0.9]">
                  {current.title}
                </h3>
                <p className="font-sans font-light text-sand/50 text-sm tracking-widest mb-6 uppercase">
                  {current.subtitle}
                </p>
                <p className="font-sans font-light text-sand/60 text-base leading-relaxed max-w-lg">
                  {current.description}
                </p>
              </div>

              <div className="lg:text-right">
                <div
                  className="font-display text-8xl lg:text-9xl font-light leading-none mb-2"
                  style={{ color: current.accentColor, opacity: 0.9 }}
                >
                  {current.stat}
                </div>
                <div className="font-mono text-[10px] tracking-widest text-sand/40 uppercase">
                  {current.statLabel}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Attraction nav dots */}
        <div className="absolute right-8 lg:right-16 top-1/2 -translate-y-1/2 flex flex-col gap-3">
          {entertainmentAttractions.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`transition-all duration-300 rounded-full ${
                active === i ? 'w-1 h-6 bg-gold-400' : 'w-1 h-2 bg-sand/30 hover:bg-sand/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Bottom stats strip */}
      <div className="container mx-auto px-8 lg:px-16 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { value: '7', label: 'World-Class Attractions' },
            { value: '14M+', label: 'Entertainment Visits/Year' },
            { value: '2.3 hrs', label: 'Average Dwell Time' },
            { value: '92%', label: 'Return Visit Rate' },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="text-center p-6 border border-sand/8"
            >
              <div className="font-display text-4xl gold-shimmer mb-2">{s.value}</div>
              <div className="font-mono text-[9px] tracking-widest text-sand/40 uppercase">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
