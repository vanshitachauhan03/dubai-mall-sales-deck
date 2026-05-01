import { motion } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-obsidian flex flex-col items-center justify-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, delay: 0.2 } }}
    >
      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-sand/10">
        <motion.div
          className="h-full bg-gold-500"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          onAnimationComplete={onComplete}
        />
      </div>

      {/* Logo area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-center"
      >
        <div className="font-display text-4xl lg:text-6xl font-light tracking-[0.2em] text-sand mb-3">
          THE DUBAI MALL
        </div>
        <div className="font-mono text-[10px] tracking-[0.5em] text-gold-500 uppercase">
          Partner Experience
        </div>
      </motion.div>

      {/* Decorative animated lines */}
      <motion.div
        className="absolute top-1/2 left-0 h-px bg-gold-500/20"
        initial={{ width: '0%' }}
        animate={{ width: '35%' }}
        transition={{ duration: 1.5, delay: 0.3 }}
      />
      <motion.div
        className="absolute top-1/2 right-0 h-px bg-gold-500/20"
        initial={{ width: '0%' }}
        animate={{ width: '35%' }}
        transition={{ duration: 1.5, delay: 0.3 }}
      />

      {/* Loading text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="absolute bottom-8 font-mono text-[10px] tracking-[0.3em] text-sand/30 uppercase"
      >
        Loading Experience
      </motion.div>
    </motion.div>
  );
}
