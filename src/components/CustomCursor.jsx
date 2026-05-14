import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plane } from 'lucide-react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 text-primary pointer-events-none z-[9999] flex items-center justify-center opacity-90"
        animate={{ x: position.x - 16, y: position.y - 16 }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.1 }}
      >
        <Plane size={32} strokeWidth={1.5} fill="currentColor" className="-rotate-45 drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]" />
      </motion.div>
    </>
  );
}
