import { motion } from 'framer-motion';

const details = [
  'Curated Michelin Menus',
  'Circadian Lighting Control',
  'Armored Ground Transfers',
  'Dedicated Concierge',
];

export default function Experience() {
  return (
    <section id="the-experience" className="py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-5">
              <div className="h-[1px] w-8 bg-primary/50" />
              <span className="text-primary text-[0.65rem] tracking-[0.4em] uppercase">The Experience</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-text-main leading-tight mb-8">
              Bespoke Dining &<br />
              <em className="text-primary not-italic">The Sensory Cabin</em>
            </h2>

            <p className="text-text-muted text-sm md:text-base font-light leading-relaxed mb-12 max-w-md">
              The cabin is your private sanctuary. We curate a true sensory experience — from personalised acoustics
              and precision humidity control, to Michelin-standard catering crafted by our global network of elite chefs.
            </p>

            <ul className="flex flex-col gap-5 mb-12">
              {details.map((detail, i) => (
                <motion.li
                  key={detail}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                  <span className="text-text-muted text-[0.72rem] tracking-[0.2em] uppercase">{detail}</span>
                </motion.li>
              ))}
            </ul>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 text-primary text-[0.7rem] tracking-[0.25em] uppercase font-medium border border-primary/30 px-7 py-3.5 hover:bg-primary hover:text-background transition-all duration-300"
            >
              Request a Charter
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[500px] lg:h-[640px] overflow-hidden"
          >
            {/* Gold corner accents */}
            <div className="absolute top-5 left-5 w-14 h-14 border-t border-l border-primary/40 z-10" />
            <div className="absolute bottom-5 right-5 w-14 h-14 border-b border-r border-primary/40 z-10" />

            <img
              src="/images/oskar-kadaksoo-i8fRj3z8bvk-unsplash.jpg"
              alt="Luxury Cabin Experience"
              className="w-full h-full object-cover saturate-[0.75] hover:scale-105 transition-transform duration-[2s] ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface/50 to-transparent" />
            <div className="absolute bottom-8 right-10 z-10">
              <span className="text-[0.6rem] text-white/25 tracking-[0.3em] uppercase">01 // The Cabin Edit</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
