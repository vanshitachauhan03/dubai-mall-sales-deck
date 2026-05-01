import { useState } from 'react';
import { motion } from 'framer-motion';
import { leasingPackages, testimonials } from '../data/content';
import { staggerContainer, fadeUp, viewport } from '../hooks/useScrollAnimation';

export default function Leasing() {
  const [activePackage, setActivePackage] = useState(0);

  return (
    <section id="leasing" className="relative py-32 lg:py-48 bg-obsidian overflow-hidden">
      {/* Atmospheric background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(201,154,26,0.1) 0%, transparent 60%)',
        }}
      />

      <div className="container mx-auto px-8 lg:px-16">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
          className="mb-20 lg:mb-28 text-center max-w-4xl mx-auto"
        >
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-8 bg-gold-500" />
            <span className="section-label">Partner With Us</span>
            <div className="h-px w-8 bg-gold-500" />
          </motion.div>

          <div className="overflow-hidden">
            <motion.h2
              variants={{
                hidden: { y: '110%' },
                visible: { y: '0%', transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="font-display font-light text-5xl lg:text-7xl xl:text-8xl leading-[0.92] text-sand"
            >
              Claim your position
              <em className="gold-gradient not-italic"> at the top.</em>
            </motion.h2>
          </div>

          <motion.p variants={fadeUp} className="mt-8 font-sans font-light text-sand/40 text-lg leading-relaxed">
            Whether you're launching a flagship, scaling a concept, or activating a campaign — Dubai Mall offers the most prestigious commercial platform on earth.
          </motion.p>
        </motion.div>

        {/* Leasing packages */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 mb-20 border border-sand/8">
          {leasingPackages.map((pkg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.9 }}
              onClick={() => setActivePackage(i)}
              className={`relative p-10 lg:p-12 cursor-pointer transition-all duration-500 border-r border-sand/8 last:border-r-0 ${
                activePackage === i
                  ? 'bg-gold-500/8'
                  : 'hover:bg-sand/3'
              }`}
            >
              {/* Active indicator */}
              {activePackage === i && (
                <motion.div
                  layoutId="activePackage"
                  className="absolute top-0 left-0 right-0 h-px bg-gold-500"
                />
              )}

              <div className="text-gold-500 text-3xl mb-6">{pkg.icon}</div>
              <div className="font-mono text-[9px] tracking-[0.3em] text-gold-500/60 uppercase mb-3">{pkg.area}</div>
              <h3 className="font-display text-4xl font-light text-sand mb-2">{pkg.tier}</h3>
              <p className="font-mono text-[10px] tracking-wide text-sand/40 uppercase mb-8">{pkg.location}</p>

              <ul className="space-y-3 mb-10">
                {pkg.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <span className="text-gold-500 text-xs mt-0.5 flex-shrink-0">—</span>
                    <span className="font-sans font-light text-sand/60 text-sm leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 font-mono text-[10px] tracking-[0.2em] uppercase transition-all duration-300 ${
                activePackage === i
                  ? 'bg-gold-500 text-obsidian'
                  : 'border border-sand/20 text-sand/50 hover:border-gold-500/40 hover:text-sand/80'
              }`}>
                {pkg.cta}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
          className="mb-20"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-12">
            <div className="h-px w-8 bg-gold-500" />
            <span className="section-label">Partner Voices</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.12 } },
                }}
                className="glass-card p-8 relative"
              >
                <div className="font-display text-5xl text-gold-500/20 absolute top-4 right-6 leading-none select-none">"</div>
                <p className="font-sans font-light text-sand/60 text-sm leading-relaxed mb-8 relative">
                  {t.quote}
                </p>
                <div className="border-t border-sand/10 pt-4">
                  <div className="font-sans font-500 text-sand text-sm">{t.name}</div>
                  <div className="font-mono text-[9px] tracking-wide text-sand/40 uppercase mt-1">{t.role}</div>
                  <div className="font-mono text-[9px] tracking-wide text-gold-500/60 uppercase">{t.brand}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <div className="gold-line mb-12" />

          <div className="font-display text-2xl font-light text-sand/50 mb-4">
            Ready to write your next chapter?
          </div>
          <div className="font-display italic text-5xl lg:text-7xl gold-gradient mb-12 leading-none">
            Let's talk.
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a
              href="mailto:leasing@thedubaimall.com"
              className="btn-primary"
            >
              leasing@thedubaimall.com
            </a>
            <a
              href="tel:+97144489999"
              className="btn-ghost"
            >
              +971 4 448 9999
            </a>
          </div>

          <p className="font-mono text-[10px] tracking-widest text-sand/25 uppercase">
            Emaar Malls Management LLC — Sheikh Mohammed Bin Rashid Blvd, Downtown Dubai
          </p>
        </motion.div>
      </div>
    </section>
  );
}
