import { motion } from 'framer-motion';

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-obsidian border-t border-sand/8 py-16">
      <div className="container mx-auto px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <button onClick={() => scrollTo('hero')}>
              <div className="font-display text-2xl font-light tracking-[0.1em] text-sand mb-2 hover:text-gold-400 transition-colors">
                THE DUBAI MALL
              </div>
            </button>
            <div className="font-mono text-[9px] tracking-[0.4em] text-gold-500 uppercase mb-6">
              Partner Experience — 2024
            </div>
            <p className="font-sans font-light text-sand/40 text-sm leading-relaxed max-w-sm">
              One address. 105 million visitors. The world's most prestigious commercial platform.
            </p>
          </div>

          <div>
            <div className="font-mono text-[9px] tracking-[0.3em] text-gold-500/60 uppercase mb-4">Leasing</div>
            <div className="space-y-2">
              <a href="mailto:leasing@thedubaimall.com" className="block font-sans text-sm text-sand/50 hover:text-sand transition-colors">leasing@thedubaimall.com</a>
              <a href="tel:+97144489999" className="block font-sans text-sm text-sand/50 hover:text-sand transition-colors">+971 4 448 9999</a>
            </div>
          </div>

          <div>
            <div className="font-mono text-[9px] tracking-[0.3em] text-gold-500/60 uppercase mb-4">Events & Partnerships</div>
            <div className="space-y-2">
              <a href="mailto:events@thedubaimall.com" className="block font-sans text-sm text-sand/50 hover:text-sand transition-colors">events@thedubaimall.com</a>
              <a href="mailto:sponsorship@thedubaimall.com" className="block font-sans text-sm text-sand/50 hover:text-sand transition-colors">sponsorship@thedubaimall.com</a>
            </div>
          </div>
        </div>

        <div className="border-t border-sand/8 pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="font-mono text-[9px] tracking-widest text-sand/25 uppercase">
            © 2024 Emaar Malls Management LLC — Sheikh Mohammed Bin Rashid Blvd, Downtown Dubai, UAE
          </div>
          <div className="flex gap-6">
            {['Privacy', 'Legal', 'Accessibility'].map((link) => (
              <span key={link} className="font-mono text-[9px] tracking-widest text-sand/25 uppercase hover:text-sand/50 cursor-pointer transition-colors">
                {link}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
