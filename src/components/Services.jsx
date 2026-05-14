import { motion } from 'framer-motion';
import { Plane, Shield, Briefcase, CalendarClock } from 'lucide-react';

const services = [
  {
    title: 'Private Charter',
    description: 'Bespoke global travel tailored to your exact schedule and preferences, ensuring absolute privacy and comfort.',
    icon: Plane
  },
  {
    title: 'Aircraft Management',
    description: "Comprehensive operational support, from crew management to maintenance oversight, protecting your asset's value.",
    icon: Shield
  },
  {
    title: 'Acquisitions & Sales',
    description: 'Expert guidance navigating the complex aircraft market, securing the optimal aircraft for your mission profile.',
    icon: Briefcase
  },
  {
    title: 'Empty Leg Flights',
    description: 'Luxurious travel opportunities on repositioning flights, offering exceptional value without compromising the experience.',
    icon: CalendarClock
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-background relative border-t border-black/5 z-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div className="max-w-xl">
            <h2 className="text-primary tracking-[0.3em] text-xs font-medium uppercase mb-4">Our Expertise</h2>
            <h3 className="font-serif text-4xl md:text-5xl leading-tight">Crafting the Perfect Flight Experience</h3>
          </div>
          <button className="hidden md:block border-b border-primary text-primary pb-1 tracking-[0.15em] uppercase text-xs hover:text-text-main hover:border-black transition-colors">
            View All Services
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="group p-8 border border-black/5 bg-surface/50 hover:bg-surface hover:shadow-xl transition-all duration-500 hover:-translate-y-2 flex flex-col items-start"
              >
                <div className="mb-6 p-4 bg-background border border-black/10 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <Icon strokeWidth={1} size={32} />
                </div>
                <h4 className="font-serif text-xl mb-4 group-hover:text-primary transition-colors">{service.title}</h4>
                <p className="text-text-muted text-sm leading-relaxed mb-8 flex-grow">
                  {service.description}
                </p>
                <div className="mt-auto w-8 h-[1px] bg-primary/30 group-hover:w-full transition-all duration-700" />
              </motion.div>
            );
          })}
        </div>
        
        <button className="md:hidden mt-12 w-full border border-primary text-primary py-4 tracking-[0.15em] uppercase text-xs hover:bg-primary hover:text-white transition-colors">
            View All Services
        </button>
      </div>
    </section>
  );
}
