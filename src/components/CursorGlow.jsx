import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CursorGlow() {
  const [point, setPoint] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const move = (event) => setPoint({ x: event.clientX, y: event.clientY });
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);

  return (
    <motion.div
      className="cursor-glow"
      animate={{ x: point.x - 160, y: point.y - 160 }}
      transition={{ type: 'spring', damping: 30, stiffness: 180, mass: 0.5 }}
      aria-hidden="true"
    />
  );
}
