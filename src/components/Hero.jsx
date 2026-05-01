import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const scrollToNext = () => {
    document.getElementById('why')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden bg-black">

      {/* Background Image */}
      <div className="absolute inset-0 scale-105">
        <img
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=2000&q=90"
          alt="Dubai Mall"
          className="w-full h-full object-cover"
          style={{
            filter: 'brightness(0.6)',
            transform: loaded ? 'scale(1.05)' : 'scale(1.12)',
            transition: 'transform 8s ease',
          }}
        />
      </div>

      {/* Overlay (lighter) */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Grain texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-24 px-8 lg:px-16">

        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mb-8"
        >
          <span className="text-white/60 text-xs tracking-widest uppercase">
            Dubai, United Arab Emirates — Est. 2008
          </span>
        </motion.div>

        {/* Headline */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 1.1, delay: 1.2 }}
            className="text-white text-5xl md:text-7xl lg:text-[7rem] leading-[0.9] font-light"
          >
            Where the world
          </motion.h1>
        </div>

        <div className="overflow-hidden mb-8">
          <motion.h1
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 1.1, delay: 1.4 }}
            className="text-yellow-400 italic text-5xl md:text-7xl lg:text-[7rem] leading-[0.9] font-light"
          >
            comes to experience
          </motion.h1>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.8 }}
          className="flex gap-6"
        >
          <button
            onClick={scrollToNext}
            className="bg-yellow-400 text-black px-6 py-3 font-semibold hover:opacity-90 transition"
          >
            Explore Experience
          </button>

          <button
            onClick={() =>
              document.getElementById('leasing')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="border border-white text-white px-6 py-3 hover:bg-white hover:text-black transition"
          >
            Partner With Us
          </button>
        </motion.div>
      </div>
    </section>
  );
}