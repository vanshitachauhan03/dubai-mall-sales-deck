import { motion } from 'framer-motion';
import { fadeUp, viewport } from '../hooks/useScrollAnimation';

export default function SectionWrapper({ children, className = '', id }) {
  return (
    <motion.div
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={fadeUp}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({ label, title, titleItalic, description, light = false }) {
  return (
    <div className="mb-16 lg:mb-24">
      {label && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <div className="flex items-center gap-4">
            <div className="h-px w-8 bg-gold-500" />
            <span className={`section-label ${light ? 'text-obsidian/50' : ''}`}>{label}</span>
          </div>
        </motion.div>
      )}

      {title && (
        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: '110%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className={`font-display font-light text-5xl lg:text-7xl xl:text-8xl leading-[0.95] ${
              light ? 'text-obsidian' : 'text-sand'
            }`}
          >
            {title}
            {titleItalic && (
              <em className="gold-gradient not-italic block lg:inline"> {titleItalic}</em>
            )}
          </motion.h2>
        </div>
      )}

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className={`mt-6 font-sans font-light text-base lg:text-lg leading-relaxed max-w-2xl ${
            light ? 'text-obsidian/60' : 'text-sand/50'
          }`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
