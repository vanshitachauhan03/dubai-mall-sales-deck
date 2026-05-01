import { motion } from 'framer-motion';
import { diningCategories } from '../data/content';
import { staggerContainer, fadeUp, scaleIn, viewport } from '../hooks/useScrollAnimation';

export default function Dining() {
  return (
    <section id="dining" className="py-32 lg:py-48 bg-sand overflow-hidden">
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
            <span className="section-label text-obsidian/50">Dining & Lifestyle</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <div className="overflow-hidden">
              <motion.h2
                variants={{
                  hidden: { y: '110%' },
                  visible: { y: '0%', transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
                }}
                className="font-display font-light text-5xl lg:text-7xl xl:text-8xl leading-[0.95] text-obsidian"
              >
                200+ ways
                <br />
                <em className="gold-gradient not-italic">to indulge.</em>
              </motion.h2>
            </div>
            <motion.p variants={fadeUp} className="font-sans font-light text-obsidian/60 text-lg leading-relaxed">
              From Michelin-starred dining rooms to authentic street food markets — Dubai Mall's culinary universe serves 93 nationalities the tastes of home, and tastes they've never known.
            </motion.p>
          </div>
        </motion.div>

        {/* Dining category grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16"
        >
          {diningCategories.map((cat, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 40, scale: 0.96 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="group relative overflow-hidden cursor-default"
              style={{ aspectRatio: '3/4' }}
            >
              {/* Background image */}
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                style={{ filter: 'brightness(0.7) saturate(0.8)' }}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="font-display text-4xl lg:text-5xl gold-shimmer leading-none mb-2">{cat.count}</div>
                <h3 className="font-sans font-600 text-sand text-sm mb-2">{cat.name}</h3>
                <p className="font-sans font-light text-sand/50 text-xs leading-relaxed opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500">
                  {cat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Fountain view feature */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={scaleIn}
          className="relative overflow-hidden group"
          style={{ aspectRatio: '21/9' }}
        >
          <img
            src="https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=2000&q=85"
            alt="Dubai Fountain View Dining"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            style={{ filter: 'brightness(0.6)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/70 via-transparent to-transparent" />

          <div className="absolute inset-0 p-12 lg:p-16 flex flex-col justify-center max-w-2xl">
            <div className="section-label mb-6">Fountain View Dining</div>
            <h3 className="font-display text-4xl lg:text-6xl font-light text-sand mb-6 leading-[0.95]">
              Dinner with the world's
              <em className="gold-gradient not-italic"> greatest show.</em>
            </h3>
            <p className="font-sans font-light text-sand/60 text-base leading-relaxed mb-8">
              46 restaurants with direct Burj Khalifa and Dubai Fountain views. The most in-demand tables in the world, reserved months in advance.
            </p>
            <button
              onClick={() => document.getElementById('leasing')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-ghost w-fit"
            >
              Enquire About F&B Opportunities
            </button>
          </div>

          {/* Gold corner lines */}
          <div className="absolute top-6 right-6 w-10 h-px bg-gold-500/60" />
          <div className="absolute top-6 right-6 w-px h-10 bg-gold-500/60" />
        </motion.div>
      </div>
    </section>
  );
}
