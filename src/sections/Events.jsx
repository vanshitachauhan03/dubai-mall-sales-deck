import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { events } from '../data/content';
import { staggerContainer, fadeUp, viewport } from '../hooks/useScrollAnimation';

function EventModal({ onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-obsidian/90 backdrop-blur-md" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 40 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative glass-card-gold p-10 max-w-lg w-full"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center text-sand/40 hover:text-sand transition-colors"
        >
          ✕
        </button>

        <div className="section-label mb-6">Event Enquiry</div>
        <h3 className="font-display text-4xl font-light text-sand mb-4 leading-tight">
          Host Your Event at Dubai Mall
        </h3>
        <p className="font-sans font-light text-sand/50 text-sm leading-relaxed mb-8">
          From intimate brand activations to mega-events attracting 500,000+ visitors — our events team will craft a platform that amplifies your brand at the world's most-visited destination.
        </p>

        <div className="space-y-4 mb-8">
          {[
            { label: 'Event Type', options: ['Brand Activation', 'Product Launch', 'Concert / Performance', 'Corporate Event', 'Fashion Show', 'Other'] },
          ].map((field) => (
            <div key={field.label}>
              <div className="font-mono text-[9px] tracking-widest text-gold-500/60 uppercase mb-2">{field.label}</div>
              <div className="flex flex-wrap gap-2">
                {field.options.map((opt) => (
                  <button
                    key={opt}
                    className="px-4 py-2 border border-sand/15 hover:border-gold-500/50 hover:bg-gold-500/10 font-mono text-[10px] tracking-wide text-sand/60 hover:text-sand transition-all duration-200"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div>
            <div className="font-mono text-[9px] tracking-widest text-gold-500/60 uppercase mb-2">Contact Email</div>
            <input
              type="email"
              placeholder="your@company.com"
              className="w-full bg-transparent border border-sand/15 focus:border-gold-500/50 outline-none px-4 py-3 font-sans text-sm text-sand placeholder-sand/30 transition-colors"
            />
          </div>
        </div>

        <button className="btn-primary w-full text-center">
          <span>Submit Enquiry</span>
        </button>

        <p className="font-mono text-[9px] tracking-wide text-sand/30 text-center mt-4">
          Our partnerships team responds within 24 hours.
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function Events() {
  const [modalOpen, setModalOpen] = useState(false);
  const [hoveredEvent, setHoveredEvent] = useState(null);

  return (
    <>
      <section id="events" className="py-32 lg:py-48 bg-sand overflow-hidden">
        <div className="container mx-auto px-8 lg:px-16">
          {/* Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={staggerContainer}
            className="mb-20 lg:mb-28"
          >
            <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
              <div className="h-px w-8 bg-gold-600" />
              <span className="section-label text-obsidian/50">Events & Activations</span>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
              <div className="overflow-hidden">
                <motion.h2
                  variants={{
                    hidden: { y: '110%' },
                    visible: { y: '0%', transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
                  }}
                  className="font-display font-light text-5xl lg:text-7xl xl:text-8xl leading-[0.92] text-obsidian"
                >
                  The world's
                  <em className="gold-gradient not-italic"> stage.</em>
                </motion.h2>
              </div>
              <motion.div variants={fadeUp}>
                <p className="font-sans font-light text-obsidian/60 text-lg leading-relaxed mb-6">
                  Dubai Mall hosts 200+ events annually — from the Dubai Shopping Festival to intimate private brand launches. Every event reaches a truly global audience.
                </p>
                <button
                  onClick={() => setModalOpen(true)}
                  className="btn-primary group relative overflow-hidden"
                >
                  <span className="relative z-10">Host Your Event</span>
                  <div className="absolute inset-0 bg-gold-300 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </button>
              </motion.div>
            </div>
          </motion.div>

          {/* Events grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-16">
            {events.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredEvent(event.id)}
                onMouseLeave={() => setHoveredEvent(null)}
                className={`group relative overflow-hidden cursor-default ${i === 0 ? 'lg:row-span-2' : ''}`}
                style={{ aspectRatio: i === 0 ? '4/5' : '16/9' }}
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ filter: 'brightness(0.55) saturate(0.85)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[9px] tracking-[0.3em] text-gold-400 uppercase">{event.type}</span>
                    <span className="font-mono text-[9px] tracking-[0.2em] text-sand/40 uppercase">{event.month}</span>
                  </div>
                  <h3 className="font-display text-3xl lg:text-4xl font-light text-sand mb-2 leading-tight">{event.title}</h3>
                  <div className="h-px w-12 bg-gold-500/40 mb-3" />
                  <p className="font-sans font-light text-sand/60 text-sm leading-relaxed mb-4 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500">
                    {event.description}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-xl gold-shimmer">{event.impact}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Platform CTA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.9 }}
            className="relative overflow-hidden p-12 lg:p-16 bg-obsidian text-center"
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0" style={{
                backgroundImage: 'repeating-linear-gradient(45deg, #c99a1a 0, #c99a1a 1px, transparent 0, transparent 50%)',
                backgroundSize: '12px 12px',
              }} />
            </div>

            <div className="relative">
              <div className="section-label text-gold-500 mb-6">Event Partnership</div>
              <h3 className="font-display text-5xl lg:text-7xl font-light text-sand mb-6 leading-tight">
                Ready to reach
                <em className="gold-gradient not-italic"> 105 million?</em>
              </h3>
              <p className="font-sans font-light text-sand/50 text-lg max-w-xl mx-auto leading-relaxed mb-10">
                Our events and partnerships team has delivered campaigns for the world's most iconic brands. Let's build yours.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => setModalOpen(true)}
                  className="btn-primary"
                >
                  Host Your Event
                </button>
                <a
                  href="mailto:partnerships@thedubaimall.com"
                  className="btn-ghost"
                >
                  Contact Events Team
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && <EventModal onClose={() => setModalOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
