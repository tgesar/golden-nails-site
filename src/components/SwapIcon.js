import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

// Swaps between icons with a short blur, so it reads as one icon changing shape.
// Pass a `name` that changes whenever the icon does.
export default function SwapIcon({ name, children, className = '' }) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={`inline-grid place-items-center ${className}`}>{children}</span>;
  return (
    <span className={`relative inline-grid place-items-center ${className}`}>
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span key={name} className="inline-grid place-items-center"
          initial={{ opacity: 0, filter: 'blur(4px)', scale: 0.8 }}
          animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
          exit={{ opacity: 0, filter: 'blur(4px)', scale: 0.8 }}
          transition={{ duration: 0.16 }}>
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
