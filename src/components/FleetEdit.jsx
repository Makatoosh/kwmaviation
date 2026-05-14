import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const fleetItems = [
  {
    number: '01',
    category: 'The Urbanist',
    name: 'Light Jets',
    description: 'Agility and short-runway access. Perfect for London City, St. Moritz, and destinations that larger aircraft cannot reach.',
    image: '/images/Lightplane.jpg',
    imagePosition: 'object-[center_80%]',
    range: 'Up to 2,000 nm',
    passengers: '4–8 seats',
  },
  {
    number: '02',
    category: 'The Continental',
    name: 'Mid-Size',
    description: 'The flying office — balancing range with a cabin configured for productivity, seamless connectivity, and executive comfort.',
    image: '/images/niklas-jonasson-vr7QkWk6bzM-unsplash.jpg',
    range: 'Up to 3,500 nm',
    passengers: '6–9 seats',
  },
  {
    number: '03',
    category: 'The Globalist',
    name: 'Ultra-Long Range',
    description: 'Sleep quality, circadian lighting, and true non-stop intercontinental reach. Wake up refreshed in any city on earth.',
    image: '/images/niklas-jonasson-OjxpywWo9HI-unsplash.jpg',
    range: 'Up to 7,500 nm',
    passengers: '8–14 seats',
  },
  {
    number: '04',
    category: 'The Executive',
    name: 'VIP Airliners',
    description: 'Palatial headroom, boardroom configurations, and ultimate legacy luxury for heads of state and the most discerning travellers.',
    image: '/images/forsaken-films-72RuhQunZEk-unsplash.jpg',
    range: 'Global',
    passengers: '14–50 seats',
  },
];

export default function FleetEdit() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="fleet" className="bg-background py-32">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="flex items-center gap-4 mb-5">
          <div className="h-[1px] w-8 bg-primary/50" />
          <span className="text-primary text-[0.65rem] tracking-[0.4em] uppercase">The Collection</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="font-serif text-4xl md:text-5xl text-text-main leading-tight">
            Masterpieces of Engineering,<br />Tailored to Your Mission.
          </h2>
          <p className="text-text-muted text-sm max-w-xs font-light leading-relaxed">
            Each aircraft is selected for performance, comfort, and the capability to deliver an uncompromising experience.
          </p>
        </div>
      </div>

      <div className="flex h-[75vh] px-6 gap-2 max-w-7xl mx-auto">
        {fleetItems.map((jet, index) => {
          const isActive = activeIndex === index;
          return (
            <div
              key={jet.number}
              className="relative overflow-hidden cursor-none"
              style={{
                flex: isActive ? 5 : 1,
                transition: 'flex 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
            >
              <img
                src={jet.image}
                alt={jet.name}
                className={`absolute inset-0 w-full h-full object-cover ${jet.imagePosition || 'object-center'} transition-all duration-1000 ${
                  isActive
                    ? 'scale-100 saturate-[0.85] brightness-[0.45]'
                    : 'scale-110 grayscale brightness-[0.2]'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/10 to-transparent" />

              {/* Collapsed state */}
              <div
                className={`absolute inset-0 z-10 flex flex-col items-center justify-between py-8 transition-opacity duration-300 ${
                  isActive ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <span className="text-primary text-xs tracking-[0.3em] font-medium">{jet.number}</span>
                <span className="text-white/40 text-[0.6rem] tracking-[0.3em] uppercase -rotate-90 whitespace-nowrap">
                  {jet.category}
                </span>
                <div className="w-[1px] h-5 bg-primary/20" />
              </div>

              {/* Expanded state */}
              <div
                className={`absolute bottom-0 left-0 right-0 z-10 p-8 md:p-10 transition-all duration-500 ${
                  isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'
                }`}
              >
                <span className="text-primary text-[0.6rem] tracking-[0.3em] uppercase mb-3 block">
                  {jet.number} — {jet.category}
                </span>
                <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white mb-4">{jet.name}</h3>
                <p className="text-white/50 text-sm font-light leading-relaxed max-w-sm mb-7">
                  {jet.description}
                </p>
                <div className="flex items-center gap-8 mb-8">
                  <div>
                    <div className="text-[0.55rem] tracking-[0.25em] uppercase text-white/30 mb-1">Range</div>
                    <div className="text-white/70 text-sm">{jet.range}</div>
                  </div>
                  <div className="w-[1px] h-7 bg-white/10" />
                  <div>
                    <div className="text-[0.55rem] tracking-[0.25em] uppercase text-white/30 mb-1">Capacity</div>
                    <div className="text-white/70 text-sm">{jet.passengers}</div>
                  </div>
                </div>
                <button className="flex items-center gap-3 text-primary text-[0.65rem] tracking-[0.2em] uppercase font-medium border border-primary/30 px-5 py-2.5 hover:bg-primary hover:text-background transition-all duration-300 group/btn">
                  Explore Class
                  <ArrowRight size={13} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
