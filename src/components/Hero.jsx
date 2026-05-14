import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with parallax effect */}
      <div className="absolute inset-0 z-0 bg-surface">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80 z-10" />
        <img 
          src="/images/KWMaviation.jpg" 
          alt="Sleek White Private Jet Flying" 
          className="w-full h-full object-cover object-[center_80%] opacity-90 scale-105 saturate-[0.8]"
        />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-6 text-center pt-20 -mt-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-primary tracking-[0.3em] text-sm md:text-base uppercase mb-6 font-medium">
            The Art of the Arrival
          </h2>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-8 tracking-tight leading-tight"
        >
          Time is the only currency <br /> that cannot be printed.
        </motion.h1>

        <motion.p 
          className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-32 font-light tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          We exist to protect yours.
        </motion.p>

        {/* The Search (Minimalist) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="max-w-3xl mx-auto bg-black/30 backdrop-blur-md border border-white/10 p-2 flex flex-col md:flex-row items-center gap-2"
        >
          <div className="flex-1 w-full bg-black/50 border border-white/5 py-3 px-6 text-left">
            <span className="text-[10px] text-white/40 uppercase tracking-[0.2em] block mb-1">Origin</span>
            <input type="text" placeholder="London (FAB)" className="bg-transparent text-white focus:outline-none w-full text-sm" />
          </div>
          <div className="flex-1 w-full bg-black/50 border border-white/5 py-3 px-6 text-left">
            <span className="text-[10px] text-white/40 uppercase tracking-[0.2em] block mb-1">Destination</span>
            <input type="text" placeholder="St. Moritz (SMV)" className="bg-transparent text-white focus:outline-none w-full text-sm" />
          </div>
          <div className="flex-1 w-full bg-black/50 border border-white/5 py-3 px-6 text-left">
            <span className="text-[10px] text-white/40 uppercase tracking-[0.2em] block mb-1">Passengers</span>
            <select className="bg-transparent text-white focus:outline-none w-full text-sm appearance-none cursor-pointer">
              <option value="1">1 Passenger</option>
              <option value="2">2 Passengers</option>
              <option value="4">4 Passengers</option>
              <option value="6+">6+ Passengers</option>
            </select>
          </div>
          <button className="bg-primary hover:bg-white text-background h-full px-8 py-4 md:py-0 text-xs font-medium tracking-[0.2em] transition-all duration-500 uppercase w-full md:w-auto mt-2 md:mt-0">
            Search
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 hidden md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/50">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden flex justify-center">
          <motion.div 
            className="w-full h-full bg-primary absolute top-0"
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
