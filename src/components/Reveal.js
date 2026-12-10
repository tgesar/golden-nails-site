import { motion, useReducedMotion } from 'framer-motion';

// Brings content in once as it scrolls into view.
// Default: a short fade and lift. With `mask`: wipes in from the bottom (for photos).
export default function Reveal({ children, delay = 0, y = 18, mask = false, className = '' }) {
  const reduce = useReducedMotion();
  const from = mask ? { clipPath: 'inset(100% 0% 0% 0%)' } : { opacity: 0, y };
  const to = mask ? { clipPath: 'inset(0% 0% 0% 0%)' } : { opacity: 1, y: 0 };
  return (
    <motion.div
      className={className}
      initial={reduce ? false : from}
      whileInView={to}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: mask ? 0.7 : 0.5, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
