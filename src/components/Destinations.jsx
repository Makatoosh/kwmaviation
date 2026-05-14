import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const destinations = [
  {
    name: 'Nice',
    iata: 'NCE',
    image: '/images/Nice.jpg',
    description: 'The spectacular French Riviera, a perennial favorite for luxury and leisure.',
  },
  {
    name: 'San Francisco',
    iata: 'SFO',
    image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=2670&auto=format&fit=crop',
    description: 'The golden gateway to Silicon Valley enterprise and pristine coastal retreats.',
  },
  {
    name: 'Edinburgh',
    iata: 'EDI',
    image: '/images/Edinburgh.jpg',
    description: 'An ancient capital merging rich heritage, exclusive golf resorts, and modern finance.',
  },
  {
    name: 'New York',
    iata: 'JFK',
    image: '/images/Newyork.jpg',
    description: 'The indispensable nexus of global commerce, arts, and unparalleled energy.',
  }
];

export default function Destinations() {
  return (
    <section id="destinations" className="py-24 bg-surface relative z-20 border-t border-black/5">
      <div className="container mx-auto px-6 mb-8 flex flex-col md:flex-row justify-between items-end gap-8">
        <div>
          <h2 className="text-primary tracking-[0.3em] text-xs font-medium uppercase mb-4">Global Reach</h2>
          <h3 className="font-serif text-4xl md:text-5xl leading-tight">Popular Destinations</h3>
        </div>
      </div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {destinations.map((dest, index) => (
            <motion.div
              key={dest.iata}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-[250px] md:h-[300px] w-full overflow-hidden group cursor-none"
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 z-10 transition-colors duration-700 pointer-events-none" />
              <img 
                src={dest.image} 
                alt={`${dest.name} background`}
                className="w-full h-full object-cover saturate-[0.8] brightness-[0.8] group-hover:scale-105 transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10 pointer-events-none" />
              
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 md:p-8 pointer-events-none">
                <div className="flex justify-between items-end w-full">
                  <div>
                    <div className="flex items-baseline gap-3 mb-2">
                      <h4 className="font-serif text-3xl md:text-4xl text-white">{dest.name}</h4>
                      <span className="text-primary text-sm md:text-base font-light tracking-[0.2em]">{dest.iata}</span>
                    </div>
                    <p className="text-white/70 text-sm max-w-sm leading-relaxed mb-0 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                      {dest.description}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                    <ArrowUpRight size={18} strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
