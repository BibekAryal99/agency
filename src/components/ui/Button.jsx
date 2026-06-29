import { forwardRef, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FaSpinner } from 'react-icons/fa6';
import { cn } from '../../utils/cn';

const variantStyles = {
  primary: 'bg-primary text-white hover:shadow-lg hover:shadow-primary/25',
  secondary: 'bg-secondary text-white hover:shadow-lg hover:shadow-secondary/25',
  outline: 'border border-white/20 text-white hover:bg-white/5 hover:border-white/30',
  ghost: 'text-white/70 hover:text-white hover:bg-white/5',
};

const sizeStyles = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-3 text-base gap-2',
  lg: 'px-8 py-4 text-lg gap-2.5',
  xl: 'px-10 py-5 text-xl gap-3',
};

export const Button = forwardRef(function Button({
  children,
  variant = 'primary',
  size = 'md',
  gradient = false,
  loading = false,
  disabled = false,
  className,
  magnetic = true,
  type = 'button',
  ...props
}, ref) {
  const buttonRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e) => {
    if (!magnetic || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setMousePos({ x: x * 0.3, y: y * 0.3 });
  }, [magnetic]);

  const handleMouseLeave = useCallback(() => {
    if (!magnetic) return;
    setMousePos({ x: 0, y: 0 });
  }, [magnetic]);

  const isDisabled = disabled || loading;

  return (
    <motion.button
      ref={(node) => {
        buttonRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      type={type}
      disabled={isDisabled}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={!isDisabled ? { scale: 1.02 } : undefined}
      whileTap={!isDisabled ? { scale: 0.98 } : undefined}
      animate={{ x: mousePos.x, y: mousePos.y }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={cn(
        'relative inline-flex items-center justify-center font-button font-semibold rounded-xl transition-colors duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variantStyles[variant],
        sizeStyles[size],
        gradient && variant === 'primary' && 'bg-gradient-to-r from-primary via-secondary to-accent bg-[length:200%_200%] animate-gradient',
        gradient && variant === 'secondary' && 'bg-gradient-to-r from-secondary via-accent to-primary bg-[length:200%_200%] animate-gradient',
        className
      )}
      {...props}
    >
      {loading && (
        <FaSpinner className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
      )}
      <span className={cn(loading && 'opacity-0', 'inline-flex items-center gap-2')}>
        {children}
      </span>
      {loading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <FaSpinner className="w-5 h-5 animate-spin" aria-hidden="true" />
        </span>
      )}
    </motion.button>
  );
});
