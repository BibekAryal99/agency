import { useState, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa6';
import { cn } from '../../utils/cn';

export function Accordion({ items = [], className, allowMultiple = false }) {
  const [openItems, setOpenItems] = useState(new Set());
  const baseId = useId();

  const toggle = (index) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        if (!allowMultiple) next.clear();
        next.add(index);
      }
      return next;
    });
  };

  return (
    <div className={cn('divide-y divide-white/5', className)}>
      {items.map((item, i) => {
        const isOpen = openItems.has(i);
        const headingId = `${baseId}-heading-${i}`;
        const panelId = `${baseId}-panel-${i}`;

        return (
          <div key={i}>
            <h3>
              <button
                id={headingId}
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className={cn(
                  'w-full flex items-center justify-between py-5 text-left',
                  'focus-visible:outline-none focus-visible:text-primary transition-colors duration-200'
                )}
              >
                <span className="text-base font-semibold text-white pr-4">
                  {item.question || item.title}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="shrink-0"
                >
                  <FaChevronDown className="w-5 h-5 text-white/40" />
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={headingId}
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="overflow-hidden"
                >
                  <div className="pb-5">
                    <p className="text-sm text-white/60 leading-relaxed">
                      {item.answer || item.content}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
