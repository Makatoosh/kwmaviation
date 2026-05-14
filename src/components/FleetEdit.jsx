import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const fleetItems = [
  {
    category: 'The Urbanist',
    name: 'Light Jets',
    description: 'Agility and short-runway access (e.g., London City, St. Moritz).',
    image: '/images/lightplane.jpg',
    imagePosition: 'object-[center_80%]',
    number: '01'
  },
  {
    category: 'The Continental',
    name: 'Mid-Size',
    description: 'The "flying office" prioritizing productivity and seamless connectivity.',
    image: '/images/niklas-jonasson-vr7QkWk6bzM-unsplash.jpg',
    number: '02'
  },
  {
    category: 'The Globalist',
    name: 'Ultra-Long Range',
    description: 'Sleep quality, circadian lighting, and true non-stop continental reach.',
    image: '/images/niklas-jonasson-OjxpywWo9HI-unsplash.jpg',
    number: '03'
  },
  {
    category: 'The Executive',
    name: 'VIP Airliners',
    description: 'Palatial headroom, boardroom configurations, and ultimate legacy luxury.',
    image: '/images/forsaken-films-72RuhQunZEk-unsplash.jpg',
    number: '04'
  }
];

export default function FleetEdit() {
  const [hoveredIndex, setHoveredIndex] = useState(0);

  return (
    <section id="the-collection" className="bg-background relative overflow-hidden z-20 py-20 pb-32">
      <div className="container mx-auto px-6 mb-12 text-center">
        <h2 className="text-primary tracking-[0.3em] text-xs font-medium uppercase mb-4">The Collection</h2>
        <h3 className="font-serif text-4xl md:text-5xl leading-tight max-w-2xl mx-auto">Masterpieces of Engineering, Tailored to Your Mission.</h3>
      </div>

      <div className="w-full h-[80vh] flex px-2 md:px-6 gap-2">
        {fleetItems.map((jet, index) => {
          const isActive = hoveredIndex === index;
          
          return (
            <div
              key={jet.category}
              className="relative rounded-sm overflow-hidden cursor-none"
              style={{
                flex: isActive ? 4 : 1,
                transition: 'flex 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onClick={() => setHoveredIndex(index)}
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 z-0 h-full w-full bg-black/50"
                style={{
                  transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                <img 
                  src={jet.image} 
                  alt={jet.name} 
                  className={`w-full h-full object-cover ${jet.imagePosition || 'object-center'} transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${isActive ? 'grayscale-0 brightness-[0.8] scale-100' : 'grayscale brightness-50 scale-110'}`}
                />
              </div>

              {/* Dark Gradient Overlay for text readability */}
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/40 to-transparent z-10 pointer-events-none" />

              {/* Collapsed State Content (Shows when flex is near 1, usually always in DOM but hidden via flex widths, though we can conditionally render it to be safe) */}
              <div 
                className={`absolute inset-0 z-20 flex flex-col items-center justify-end pb-8 transition-opacity duration-300 ${isActive ? 'opacity-0 delay-0' : 'opacity-100 delay-300'}`}
                style={{ pointerEvents: isActive ? 'none' : 'auto' }}
              >
                <span className="text-primary text-sm tracking-widest uppercase mb-auto mt-8 font-medium">{jet.number}</span>
                <span className="text-white/80 uppercase tracking-[0.3em] text-xs font-medium -rotate-90 origin-bottom mb-24 whitespace-nowrap">
                  {jet.category}
                </span>
              </div>

              {/* Expanded State Content */}
              <div 
                className={`absolute inset-0 z-30 flex flex-col justify-end p-8 md:p-12 transition-all duration-700 delay-100 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ pointerEvents: isActive ? 'auto' : 'none' }}
              >
                <span className="text-primary text-xs md:text-sm tracking-[0.2em] uppercase mb-3 block opacity-90">{jet.number} // {jet.category}</span>
                <h4 className="font-serif text-3xl md:text-5xl text-white mb-4 whitespace-nowrap">{jet.name}</h4>
                <p className="text-white/70 text-sm md:text-base max-w-md font-light leading-relaxed mb-8 line-clamp-2 md:line-clamp-none">
                  {jet.description}
                </p>
                <div>
                  <button className="bg-transparent border border-primary/50 text-white hover:bg-primary hover:text-black px-6 py-3 text-[10px] md:text-xs font-medium tracking-[0.2em] uppercase transition-colors duration-300">
                    Explore Class
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
