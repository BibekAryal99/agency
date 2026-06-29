import { motion } from 'framer-motion';
import { FaStar, FaQuoteLeft } from 'react-icons/fa6';
import { cn } from '../../utils/cn';

export function TestimonialCard({
  avatar,
  name,
  role,
  company,
  quote,
  rating = 5,
  className,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -6 }}
      className={cn('group relative', className)}
    >
      <div className="relative h-full p-8 rounded-2xl glass glass-hover transition-all duration-300">
        <FaQuoteLeft className="absolute top-6 right-6 w-8 h-8 text-primary/10" />

        <div className="flex items-center gap-1 mb-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <FaStar
              key={i}
              className={cn(
                'w-4 h-4',
                i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-white/10'
              )}
            />
          ))}
        </div>

        <blockquote className="text-white/70 leading-relaxed mb-8 text-[15px] italic">
          &ldquo;{quote}&rdquo;
        </blockquote>

        <div className="flex items-center gap-4 mt-auto">
          <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border-2 border-white/10">
            {avatar ? (
              <img
                src={avatar}
                alt={name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full bg-primary/20 flex items-center justify-center">
                <span className="text-primary font-heading font-bold text-lg">
                  {name?.charAt(0)}
                </span>
              </div>
            )}
          </div>
          <div>
            <p className="text-sm font-semibold text-white">{name}</p>
            <p className="text-xs text-white/40">
              {role}{company ? `, ${company}` : ''}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
