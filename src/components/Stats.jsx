import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { stats } from '../data/content';
import { staggerContainer, fadeUp, viewport } from '../hooks/useScrollAnimation';

function CountUp({ value, suffix, inView }) {
  const [displayed, setDisplayed] = useState(0);

  if (inView && displayed === 0) {
    let start = 0;
    const duration = 2000;
    const step = value / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setDisplayed(value);
        clearInterval(timer);
      } else {
        setDisplayed(Math.floor(start * 10) / 10);
      }
    }, 16);
  }

  const formatted = value < 10 && value % 1 !== 0
    ? displayed.toFixed(1)
    : Math.floor(displayed).toLocaleString();

  return (
    <span className="stat-number">
      {formatted}{suffix}
    </span>
  );
}

export default function Stats() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section id="why" className="relative py-32 lg:py-48 bg-obsidian overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03]">
        <div className="font-display text-[30vw] font-light text-sand leading-none select-none">DM</div>
      </div>

      {/* Top gold line */}
      <div className="gold-line w-full absolute top-0" />

      <div className="container mx-auto px-8 lg:px-16" ref={ref}>
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
          className="mb-20 lg:mb-32"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <div className="h-px w-8 bg-gold-500" />
            <span className="section-label">Scale & Reach</span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h2
              variants={{
                hidden: { y: '110%' },
                visible: { y: '0%', transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="font-display font-light text-5xl lg:text-7xl xl:text-8xl leading-[0.95] text-sand"
            >
              The world's most
              <em className="gold-gradient not-italic"> visited</em>
              <br />destination.
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUp}
            className="mt-8 font-sans font-light text-sand/50 text-lg max-w-2xl leading-relaxed"
          >
            Dubai Mall isn't just the world's largest mall — it's a sovereign retail nation. A destination that transcends commerce and becomes culture.
          </motion.p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
          className="grid grid-cols-2 lg:grid-cols-4 gap-0"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.9, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="group relative p-8 lg:p-12 border border-sand/8 hover:border-gold-500/30 transition-colors duration-500"
            >
              {/* Hover fill */}
              <div className="absolute inset-0 bg-gold-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative">
                <div className="font-display text-5xl lg:text-6xl xl:text-7xl font-light gold-shimmer mb-3 leading-none">
                  {inView ? <CountUp value={stat.value} suffix={stat.suffix} inView={inView} /> : `0${stat.suffix}`}
                </div>
                <div className="font-sans font-500 text-sand text-sm tracking-wide mb-2">{stat.label}</div>
                <div className="font-mono text-[10px] text-sand/30 tracking-wide leading-relaxed">{stat.subLabel}</div>

                {/* Decorative corner */}
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-gold-500/0 group-hover:border-gold-500/40 transition-colors duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Glassmorphism feature cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
          className="mt-16 lg:mt-24 grid grid-cols-1 lg:grid-cols-3 gap-4"
        >
          {[
            {
              icon: '◆',
              title: 'Prime Location',
              body: 'Downtown Dubai — Adjacent to Burj Khalifa and Dubai Fountain. The most photographed square kilometer on Earth.',
            },
            {
              icon: '◈',
              title: 'Global Connectivity',
              body: 'Linked to Dubai International Airport via metro. Serving 93+ nationalities and 14M international tourist visitors annually.',
            },
            {
              icon: '◇',
              title: 'Year-Round Commerce',
              body: '365 days of footfall. No seasonality. Powered by Dubai\'s climate-controlled lifestyle and perpetual event calendar.',
            },
          ].map((card, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.15 } },
              }}
              className="glass-card-gold p-8 group hover:bg-gold-500/8 transition-colors duration-500"
            >
              <div className="text-gold-500 text-2xl mb-6">{card.icon}</div>
              <h3 className="font-sans font-600 text-sand text-base mb-3">{card.title}</h3>
              <p className="font-sans font-light text-sand/50 text-sm leading-relaxed">{card.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
