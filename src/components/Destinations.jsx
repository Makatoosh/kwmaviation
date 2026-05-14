import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const destinations = [
  {
    name: 'Nice',
    iata: 'NCE',
    region: 'French Riviera',
    image: '/images/Nice.jpg',
    description: 'The azure coast where old money meets warm Mediterranean air.',
  },
  {
    name: 'San Francisco',
    iata: 'SFO',
    region: 'West Coast USA',
    image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=2670&auto=format&fit=crop',
    description: 'Gateway to Silicon Valley enterprise and pristine coastal retreats.',
  },
  {
    name: 'Edinburgh',
    iata: 'EDI',
    region: 'Scotland',
    image: '/images/Edinburgh.jpg',
    description: 'Ancient capital merging rich heritage, golf, and modern finance.',
  },
  {
    name: 'New York',
    iata: 'JFK',
    region: 'East Coast USA',
    image: '/images/Newyork.jpg',
    description: 'The indispensable nexus of global commerce and unparalleled energy.',
  },
];

export default function Destinations() {
  return (
    <section id="destinations" className="py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-5">
          <div className="h-[1px] w-8 bg-primary/50" />
          <span className="text-primary text-[0.65rem] tracking-[0.4em] uppercase">Global Reach</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-text-main leading-tight">
            Popular Destinations
          </h2>
          <a
            href="#contact"
            className="text-text-muted text-[0.7rem] tracking-[0.2em] uppercase hover:text-primary transition-colors border-b border-text-muted/20 pb-0.5 self-start md:self-auto"
          >
            View all routes
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {destinations.map((dest, index) => (
            <motion.div
              key={dest.iata}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-[280px] md:h-[320px] overflow-hidden group cursor-none"
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover saturate-[0.6] brightness-[0.45] group-hover:brightness-[0.6] group-hover:scale-105 transition-all duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent" />

              <div className="absolute inset-0 p-7 md:p-8 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="text-primary text-[0.6rem] tracking-[0.35em] uppercase">{dest.region}</span>
                  <div className="w-8 h-8 border border-white/20 flex items-center justify-center text-white opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
                    <ArrowUpRight size={14} strokeWidth={1.5} />
                  </div>
                </div>
                <div>
                  <div className="flex items-baseline gap-3 mb-2">
                    <h3 className="font-serif text-3xl md:text-4xl text-white">{dest.name}</h3>
                    <span className="text-primary/80 text-sm tracking-[0.15em]">{dest.iata}</span>
                  </div>
                  <p className="text-white/50 text-sm font-light leading-relaxed max-w-xs opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    {dest.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
