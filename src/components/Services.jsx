import { motion } from 'framer-motion';
import { Plane, Shield, Briefcase, CalendarClock } from 'lucide-react';

const services = [
  {
    number: '01',
    title: 'Private Charter',
    description: 'Bespoke global travel tailored to your exact schedule and preferences, ensuring absolute privacy and uncompromising comfort.',
    icon: Plane,
  },
  {
    number: '02',
    title: 'Aircraft Management',
    description: 'Comprehensive operational support — crew management, maintenance oversight, and regulatory compliance protecting your asset.',
    icon: Shield,
  },
  {
    number: '03',
    title: 'Acquisitions & Sales',
    description: 'Expert guidance navigating the aircraft market, securing the optimal aircraft matched precisely to your mission profile.',
    icon: Briefcase,
  },
  {
    number: '04',
    title: 'Empty Leg Flights',
    description: 'Access exceptional value on repositioning flights without compromising the luxurious KWM experience.',
    icon: CalendarClock,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-5">
          <div className="h-[1px] w-8 bg-primary/50" />
          <span className="text-primary text-[0.65rem] tracking-[0.4em] uppercase">Our Expertise</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <h2 className="font-serif text-4xl md:text-5xl text-text-main leading-tight">
            Crafting the Perfect<br />Flight Experience
          </h2>
          <button className="text-primary text-[0.7rem] tracking-[0.2em] uppercase border-b border-primary/30 pb-0.5 hover:border-primary transition-colors self-start md:self-auto">
            View All Services
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border border-white/[0.06]">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`p-10 md:p-12 group hover:bg-surface transition-colors duration-500 border-white/[0.06] ${
                  index < 2 ? 'border-b' : ''
                } ${
                  index % 2 === 0 ? 'md:border-r' : ''
                }`}
              >
                <div className="flex justify-between items-start mb-10">
                  <span className="font-serif text-5xl text-white/[0.05] group-hover:text-primary/15 transition-colors duration-500 leading-none">
                    {service.number}
                  </span>
                  <div className="text-text-muted group-hover:text-primary transition-colors duration-400">
                    <Icon size={20} strokeWidth={1} />
                  </div>
                </div>
                <h3 className="font-serif text-xl md:text-2xl text-text-main mb-4 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-text-muted text-sm font-light leading-relaxed mb-8">{service.description}</p>
                <div className="h-[1px] w-8 bg-primary/30 group-hover:w-full transition-all duration-700" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
