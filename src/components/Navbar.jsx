import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-xl border-b border-white/[0.06] py-4'
            : 'bg-transparent py-7'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex flex-col">
            <span className="font-serif text-xl md:text-2xl tracking-[0.25em] text-primary uppercase leading-none">
              KWM Aviation
            </span>
            <span className="text-[0.6rem] tracking-[0.3em] text-text-muted uppercase mt-1 font-light">
              Luxury Charter
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-10">
            {['Fleet', 'Services', 'Destinations', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[0.7rem] font-medium tracking-[0.2em] uppercase text-text-muted hover:text-text-main transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden md:inline-block text-[0.7rem] tracking-[0.2em] uppercase font-medium border border-primary/50 text-primary px-6 py-2.5 hover:bg-primary hover:text-background transition-all duration-300"
          >
            Enquire
          </a>

          <button className="md:hidden text-text-main" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={22} strokeWidth={1.5} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-background flex flex-col"
          >
            <div className="flex justify-between items-center px-6 py-7">
              <a href="#" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="font-serif text-xl tracking-[0.25em] text-primary uppercase">KWM Aviation</a>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X size={22} strokeWidth={1.5} className="text-text-muted" />
              </button>
            </div>
            <nav className="flex flex-col px-6 mt-16 gap-8">
              {['Fleet', 'Services', 'Destinations', 'Contact'].map((item, i) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="font-serif text-4xl text-text-main hover:text-primary transition-colors"
                >
                  {item}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
