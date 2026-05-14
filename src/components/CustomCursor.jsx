import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const rafRef = useRef(null);
  const rawPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const onMove = (e) => {
      rawPos.current = { x: e.clientX, y: e.clientY };
    };

    const loop = () => {
      setPos({ ...rawPos.current });
      rafRef.current = requestAnimationFrame(loop);
    };

    const onEnter = (e) => {
      if (e.target.closest('a, button, [role="button"], input, select')) {
        setIsHovering(true);
      }
    };
    const onLeave = (e) => {
      if (e.target.closest('a, button, [role="button"], input, select')) {
        setIsHovering(false);
      }
    };
    const onDown = () => setIsClicking(true);
    const onUp = () => setIsClicking(false);

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onEnter);
    window.addEventListener('mouseout', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onEnter);
      window.removeEventListener('mouseout', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border border-primary/60"
        animate={{
          x: pos.x - (isHovering ? 20 : 16),
          y: pos.y - (isHovering ? 20 : 16),
          width: isHovering ? 40 : 32,
          height: isHovering ? 40 : 32,
          opacity: isClicking ? 0.4 : 0.8,
        }}
        transition={{ type: 'spring', stiffness: 180, damping: 22, mass: 0.5 }}
      />
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-primary"
        animate={{
          x: pos.x - (isClicking ? 3 : 2),
          y: pos.y - (isClicking ? 3 : 2),
          width: isClicking ? 6 : 4,
          height: isClicking ? 6 : 4,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      />
    </>
  );
}
