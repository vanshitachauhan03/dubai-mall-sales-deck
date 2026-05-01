import { useRef } from 'react';
import { motion } from 'framer-motion';
import { retailBrands, luxuryBrands } from '../data/content';
import { staggerContainer, fadeUp, viewport } from '../hooks/useScrollAnimation';

export default function Retail() {
  const scrollRef = useRef(null);

  const allBrands = [...retailBrands, ...retailBrands]; // duplicate for infinite feel

  return (
    <section id="retail" className="py-32 lg:py-48 bg-sand overflow-hidden">
      <div className="container mx-auto px-8 lg:px-16 mb-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <div className="h-px w-8 bg-gold-600" />
            <span className="section-label text-obsidian/50">Retail Universe</span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h2
              variants={{
                hidden: { y: '110%' },
                visible: { y: '0%', transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="font-display font-light text-5xl lg:text-7xl xl:text-8xl leading-[0.95] text-obsidian"
            >
              Every brand.
              <em className="gold-gradient not-italic"> Every story.</em>
            </motion.h2>
          </div>

          <motion.p variants={fadeUp} className="mt-6 font-sans font-light text-obsidian/60 text-lg max-w-2xl leading-relaxed">
            From the world's most coveted luxury houses to digital-native disruptors — Dubai Mall curates the complete spectrum of global retail.
          </motion.p>
        </motion.div>
      </div>

      {/* Scrolling brand ticker — Row 1 */}
      <div className="relative mb-3 overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="flex gap-3 whitespace-nowrap"
        >
          {[...retailBrands, ...retailBrands, ...retailBrands].map((brand, i) => (
            <div
              key={i}
              className="flex-shrink-0 px-8 py-4 border border-obsidian/10 bg-obsidian/5 hover:bg-gold-500/10 hover:border-gold-500/30 transition-all duration-300 cursor-default"
            >
              <span className="font-sans font-500 text-obsidian/70 text-sm tracking-wide whitespace-nowrap">{brand}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scrolling brand ticker — Row 2 (reverse) */}
      <div className="relative mb-16 overflow-hidden">
        <motion.div
          animate={{ x: ['-50%', '0%'] }}
          transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
          className="flex gap-3 whitespace-nowrap"
        >
          {[...luxuryBrands, ...luxuryBrands, ...luxuryBrands].map((brand, i) => (
            <div
              key={i}
              className="flex-shrink-0 px-8 py-4 border border-gold-600/20 bg-gold-500/5 hover:bg-gold-500/15 hover:border-gold-500/50 transition-all duration-300 cursor-default"
            >
              <span className="font-display italic text-obsidian/60 text-sm tracking-wide whitespace-nowrap">{brand}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Grid of retail zones */}
      <div className="container mx-auto px-8 lg:px-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-3 gap-4"
        >
          {[
            {
              zone: 'Fashion Avenue',
              area: '180,000 sqft',
              brands: '70+ Luxury Brands',
              description: 'The most concentrated luxury retail in the Middle East. Louis Vuitton, Chanel, Hermès and the world\'s great houses — all under one magnificent roof.',
              image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=85',
              dark: true,
            },
            {
              zone: 'Grand Atrium',
              area: 'Level G & 1',
              brands: '50+ Premium Brands',
              description: 'The beating heart of Dubai Mall. Soaring architecture frames a curated mix of premium global brands and lifestyle destinations.',
              image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=85',
              dark: false,
            },
            {
              zone: 'Zabeel District',
              area: '250,000 sqft',
              brands: '100+ Mainstream & Sport',
              description: 'Where sport meets street culture. Nike, Adidas, and the world\'s most coveted sneaker and lifestyle brands converge.',
              image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=85',
              dark: true,
            },
          ].map((zone, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.9, delay: i * 0.15 } },
              }}
              className="group relative overflow-hidden cursor-default"
              style={{ aspectRatio: i === 1 ? '3/4' : '3/4' }}
            >
              {/* Image */}
              <img
                src={zone.image}
                alt={zone.zone}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className={`absolute inset-0 transition-opacity duration-500 ${
                zone.dark
                  ? 'bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent'
                  : 'bg-gradient-to-t from-obsidian/90 via-obsidian/30 to-transparent'
              }`} />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="font-mono text-[9px] tracking-[0.3em] text-gold-400 uppercase mb-2">{zone.area}</div>
                <h3 className="font-display text-3xl font-light text-sand mb-1">{zone.zone}</h3>
                <div className="font-mono text-[10px] tracking-widest text-sand/50 uppercase mb-4">{zone.brands}</div>
                <p className="font-sans font-light text-sand/60 text-sm leading-relaxed opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {zone.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
