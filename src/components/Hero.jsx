import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex flex-col">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/KWMaviation.jpg"
          alt="Private Jet"
          className="w-full h-full object-cover object-[center_80%] saturate-[0.6] brightness-[0.3]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-transparent to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full max-w-7xl mx-auto px-6 w-full">
        {/* Center */}
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="h-[1px] w-10 bg-primary/50" />
            <span className="text-primary text-[0.65rem] tracking-[0.45em] uppercase font-medium">
              Private Aviation
            </span>
            <div className="h-[1px] w-10 bg-primary/50" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-text-main leading-[1.05] tracking-tight max-w-4xl"
          >
            Time is the only<br />
            <em className="text-primary not-italic">currency</em> that<br />
            cannot be printed.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="mt-7 text-text-muted text-sm md:text-base font-light tracking-wide"
          >
            We exist to protect yours.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="mt-12 flex items-center gap-8"
          >
            <a
              href="#fleet"
              className="bg-primary text-background text-[0.7rem] tracking-[0.25em] uppercase font-medium px-8 py-3.5 hover:bg-primary/90 transition-colors"
            >
              Explore Fleet
            </a>
            <a
              href="#contact"
              className="text-[0.7rem] tracking-[0.25em] uppercase font-medium text-text-muted hover:text-text-main transition-colors border-b border-text-muted/30 pb-0.5"
            >
              Request Charter
            </a>
          </motion.div>
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="pb-12 flex justify-between items-end w-full"
        >
          <div className="hidden md:flex gap-16">
            {[
              { value: '500+', label: 'Routes Flown' },
              { value: '12+', label: 'Years Experience' },
              { value: '100%', label: 'Safety Record' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-serif text-2xl text-text-main">{stat.value}</div>
                <div className="text-[0.6rem] tracking-[0.25em] uppercase text-text-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center gap-2 mx-auto md:mx-0">
            <span className="text-[0.6rem] uppercase tracking-[0.3em] text-text-muted">Scroll</span>
            <div className="w-[1px] h-10 bg-white/10 overflow-hidden relative">
              <motion.div
                className="absolute top-0 left-0 w-full bg-primary"
                animate={{ y: ['-100%', '100%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                style={{ height: '100%' }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
