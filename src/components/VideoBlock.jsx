import { motion } from 'framer-motion';
import { staggerContainer, fadeUp, viewport } from '../hooks/useScrollAnimation';

export default function VideoBlock() {
  return (
    <section className="relative bg-obsidian overflow-hidden">
      {/* Full-bleed panoramic image with parallax feel */}
      <motion.div
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
        style={{ height: '80vh', minHeight: '500px' }}
      >
        <img
          src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=2400&q=90"
          alt="Downtown Dubai skyline view"
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.4) saturate(0.8)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-transparent to-obsidian" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/50 to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 container mx-auto px-8 lg:px-16 flex flex-col justify-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
              <div className="h-px w-8 bg-gold-500" />
              <span className="section-label">Downtown Dubai</span>
            </motion.div>

            <div className="overflow-hidden mb-4">
              <motion.p
                variants={{
                  hidden: { y: '110%' },
                  visible: { y: '0%', transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] } },
                }}
                className="font-display font-light text-4xl lg:text-6xl xl:text-7xl text-sand leading-[0.95]"
              >
                The address that
                <em className="gold-gradient not-italic"> defines prestige.</em>
              </motion.p>
            </div>

            <motion.p
              variants={fadeUp}
              className="font-sans font-light text-sand/50 text-lg leading-relaxed max-w-xl mt-6"
            >
              Situated at the base of the world's tallest building, in the world's most visited city — Dubai Mall's location isn't just prime real estate. It's the most powerful commercial address on the planet.
            </motion.p>
          </motion.div>
        </div>

        {/* Floating data points */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="absolute bottom-12 right-8 lg:right-16 flex flex-col gap-3"
        >
          {[
            { label: 'From Airport', value: '25 min' },
            { label: 'Metro Connected', value: 'Direct' },
            { label: 'Hotel Rooms Nearby', value: '20,000+' },
          ].map((item, i) => (
            <div key={i} className="glass-card px-5 py-3 text-right">
              <div className="font-display text-xl text-gold-400">{item.value}</div>
              <div className="font-mono text-[9px] tracking-widest text-sand/40 uppercase">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
