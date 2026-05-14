import { motion } from 'framer-motion';

export default function Experience() {
  return (
    <section id="the-experience" className="py-32 bg-surface relative z-20 border-t border-b border-black/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-primary tracking-[0.3em] text-xs font-medium uppercase mb-6">The Experience</h2>
            <h3 className="font-serif text-4xl md:text-5xl leading-tight mb-8">
              Bespoke Dining & <br /> The Sensory Cabin
            </h3>
            
            <p className="text-text-muted text-sm md:text-base font-light leading-relaxed mb-8 max-w-lg">
              The cabin is your private sanctuary. We curate a true sensory experience—from personalized acoustics and precision humidity control, to Michelin-standard catering crafted by our global network of elite chefs.
            </p>
            
            <ul className="flex flex-col gap-6 text-sm">
              <li className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-primary/50" />
                <span className="tracking-wide uppercase text-xs">Curated Michelin Menus</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-primary/50" />
                <span className="tracking-wide uppercase text-xs">Circadian Lighting Control</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-primary/50" />
                <span className="tracking-wide uppercase text-xs">Armored Helicopter Transfers</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[600px] w-full group overflow-hidden"
          >
             <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent z-10" />
             <img 
               src="/images/oskar-kadaksoo-i8fRj3z8bvk-unsplash.jpg" 
               alt="Luxury In-Flight Experience" 
               className="w-full h-full object-cover saturate-[0.8] group-hover:scale-105 transition-transform duration-[2s] ease-out"
             />
             <div className="absolute bottom-8 right-8 z-20 hidden md:block">
               <span className="text-[10px] text-white/50 uppercase tracking-[0.3em] font-medium block text-right">01 // The Cabin Edit</span>
             </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
