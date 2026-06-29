import { motion } from 'framer-motion';
import { useCursor } from '../context/CursorContext';
import { cn } from '../utils/cn';

export function CustomCursor() {
  const { position, hovering, variant } = useCursor();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  if (isMobile) return null;

  const variants = {
    default: { width: 20, height: 20, backgroundColor: 'rgba(79, 70, 229, 0.5)', mixBlendMode: 'normal' },
    text: { width: 80, height: 80, backgroundColor: 'rgba(79, 70, 229, 0.1)', mixBlendMode: 'difference' },
    link: { width: 60, height: 60, backgroundColor: 'rgba(79, 70, 229, 0.2)', mixBlendMode: 'difference' },
  };

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        animate={{
          x: position.x - (variants[variant]?.width || 20) / 2,
          y: position.y - (variants[variant]?.height || 20) / 2,
          ...(variants[variant] || variants.default),
        }}
        transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      />
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full"
        animate={{
          x: position.x - 4,
          y: position.y - 4,
          width: 8,
          height: 8,
          backgroundColor: '#4F46E5',
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </>
  );
}

export function useCursorHandlers() {
  const { setVariant, setHovering } = useCursor();

  const getCursorHandlers = (type = 'link') => ({
    onMouseEnter: () => { setVariant(type); setHovering(true); },
    onMouseLeave: () => { setVariant('default'); setHovering(false); },
  });

  return { getCursorHandlers };
}
