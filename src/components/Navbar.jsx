import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 w-full z-50 transition-colors duration-500 ${
          isScrolled ? 'bg-background/90 backdrop-blur-lg border-b border-black/5 py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 h-full flex items-center justify-between">
          <div className="relative inline-flex flex-col items-center">
            <span className="font-serif text-2xl md:text-3xl tracking-widest text-primary uppercase">
              KWM Aviation
            </span>
            <div className="flex items-center w-full justify-center gap-2 mt-2 mb-1">
              <div className="h-[1px] w-8 md:w-12 bg-primary/60"></div>
              <div className="w-1.5 h-1.5 rotate-45 border border-primary/60"></div>
              <div className="h-[1px] w-8 md:w-12 bg-primary/60"></div>
            </div>
            <span className="text-[0.7rem] md:text-xs tracking-[0.25em] text-text-muted font-medium uppercase mt-1">
              Luxury Aviation Services
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-10">
            {['Fleet', 'Services', 'Management', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className={`text-xs font-medium tracking-[0.15em] hover:text-primary transition-colors uppercase ${isScrolled ? 'text-text-main/80 hover:text-text-main' : 'text-white/80 hover:text-white'}`}
              >
                {item}
              </a>
            ))}
            <button className="bg-primary/10 border border-primary text-primary px-6 py-2 text-xs tracking-[0.15em] uppercase hover:bg-primary hover:text-white transition-all duration-300">
              Enquire
            </button>
          </nav>

          <button 
            className="md:hidden text-primary"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={28} strokeWidth={1.5} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-xl flex flex-col pt-24 px-6"
          >
            <button 
              className="absolute top-6 right-6 text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={32} strokeWidth={1.5} />
            </button>
            <nav className="flex flex-col gap-8 items-center mt-12">
              {['Fleet', 'Services', 'Management', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-3xl tracking-widest text-text-main hover:text-primary transition-colors uppercase"
                >
                  {item}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
