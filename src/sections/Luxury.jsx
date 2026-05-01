import { motion } from 'framer-motion';
import { luxuryBrands } from '../data/content';
import { staggerContainer, fadeUp, fadeLeft, fadeRight, viewport } from '../hooks/useScrollAnimation';

export default function Luxury() {
  return (
    <section id="luxury" className="relative py-32 lg:py-48 bg-obsidian overflow-hidden">
      {/* Atmospheric background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: 'radial-gradient(ellipse at 30% 50%, rgba(201,154,26,0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(201,154,26,0.08) 0%, transparent 50%)',
        }}
      />

      {/* Vertical decorative lines */}
      <div className="absolute top-0 bottom-0 left-[15%] w-px bg-gradient-to-b from-transparent via-gold-500/20 to-transparent hidden lg:block" />
      <div className="absolute top-0 bottom-0 right-[15%] w-px bg-gradient-to-b from-transparent via-gold-500/20 to-transparent hidden lg:block" />

      <div className="container mx-auto px-8 lg:px-16">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
          className="mb-24 lg:mb-32 max-w-4xl"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <div className="h-px w-8 bg-gold-500" />
            <span className="section-label">Fashion Avenue</span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h2
              variants={{
                hidden: { y: '110%' },
                visible: { y: '0%', transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="font-display font-light text-5xl lg:text-7xl xl:text-8xl leading-[0.92] text-sand"
            >
              Where luxury
              <br />
              <em className="gold-gradient not-italic">finds its throne.</em>
            </motion.h2>
          </div>

          <motion.p variants={fadeUp} className="mt-8 font-sans font-light text-sand/40 text-lg max-w-xl leading-relaxed">
            Fashion Avenue — Dubai Mall's dedicated luxury precinct — is the singular destination where the world's most revered maisons command the stage they deserve.
          </motion.p>
        </motion.div>

        {/* Large feature layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          {/* Left: Image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeLeft}
            className="relative overflow-hidden group"
            style={{ aspectRatio: '4/5' }}
          >
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=90"
              alt="Fashion Avenue"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              style={{ filter: 'contrast(1.05) saturate(0.9)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent" />

            {/* Gold frame lines */}
            <div className="absolute top-4 left-4 w-8 h-px bg-gold-500/60" />
            <div className="absolute top-4 left-4 w-px h-8 bg-gold-500/60" />
            <div className="absolute bottom-4 right-4 w-8 h-px bg-gold-500/60" />
            <div className="absolute bottom-4 right-4 w-px h-8 bg-gold-500/60" />
          </motion.div>

          {/* Right: Content + brand list */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeRight}
            className="flex flex-col justify-between p-0 lg:pl-8"
          >
            {/* Key fact */}
            <div className="glass-card-gold p-8 mb-6">
              <div className="font-display text-6xl lg:text-8xl font-light gold-shimmer leading-none mb-4">
                70+
              </div>
              <div className="font-sans font-500 text-sand text-sm tracking-widest uppercase mb-3">Luxury Houses</div>
              <p className="font-sans font-light text-sand/40 text-sm leading-relaxed">
                The highest concentration of luxury brands under a single roof in the entire Middle East and Africa region.
              </p>
            </div>

            {/* Brand grid */}
            <div>
              <div className="font-mono text-[9px] tracking-[0.3em] text-gold-500/60 uppercase mb-4">Resident Maisons</div>
              <div className="grid grid-cols-3 gap-2">
                {luxuryBrands.slice(0, 15).map((brand, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04, duration: 0.5 }}
                    className="group px-3 py-2 border border-sand/8 hover:border-gold-500/40 hover:bg-gold-500/5 transition-all duration-300 cursor-default"
                  >
                    <span className="font-display italic text-sand/50 text-xs group-hover:text-sand/80 transition-colors duration-300">{brand}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Proposition */}
            <div className="mt-6 pt-6 border-t border-sand/10">
              <div className="flex gap-8">
                <div>
                  <div className="font-display text-2xl gold-shimmer">AED 18,000</div>
                  <div className="font-mono text-[9px] tracking-widest text-sand/40 uppercase">Avg. Spend/Visitor</div>
                </div>
                <div>
                  <div className="font-display text-2xl text-sand">3.4×</div>
                  <div className="font-mono text-[9px] tracking-widest text-sand/40 uppercase">vs Regional Average</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.9 }}
          className="mt-16 lg:mt-24 max-w-3xl mx-auto text-center"
        >
          <div className="font-display italic text-3xl lg:text-4xl text-sand/70 leading-relaxed mb-6">
            "Fashion Avenue is not a mall corridor. It is the most prestigious private street in the world — with a roof."
          </div>
          <div className="font-mono text-[10px] tracking-[0.3em] text-gold-500 uppercase">Sophie Dumont — VP Retail, Maison Lumière</div>
        </motion.div>
      </div>
    </section>
  );
}
