import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import { FaGithub } from 'react-icons/fa6';
import { cn } from '../../utils/cn';

export function ProjectCard({
  image,
  title,
  description,
  category,
  technologies = [],
  liveUrl,
  githubUrl,
  className,
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    if (!imgRef.current) return;
    if (imgRef.current.complete) {
      setIsLoaded(true);
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className={cn('group relative', className)}
    >
      <div className="relative overflow-hidden rounded-2xl glass">
        <div className="aspect-[4/3] relative overflow-hidden">
          {!isLoaded && !imgError && (
            <div className="absolute inset-0 bg-surface-light animate-pulse" />
          )}
          {imgError ? (
            <div className="absolute inset-0 bg-surface-light flex items-center justify-center">
              <span className="text-white/30 font-heading text-lg">No Image</span>
            </div>
          ) : (
            <img
              ref={imgRef}
              src={image}
              alt={title}
              loading="lazy"
              onLoad={() => setIsLoaded(true)}
              onError={() => setImgError(true)}
              className={cn(
                'w-full h-full object-cover transition-all duration-700 group-hover:scale-110',
                isLoaded ? 'opacity-100' : 'opacity-0'
              )}
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${title} live`}
                className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-primary transition-colors duration-200"
              >
                <FaArrowUpRightFromSquare className="w-5 h-5 text-white" />
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${title} source code`}
                className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-primary transition-colors duration-200"
              >
                <FaGithub className="w-5 h-5 text-white" />
              </a>
            )}
          </div>
        </div>

        {category && (
          <span className="absolute top-4 left-4 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-lg bg-primary/20 text-primary backdrop-blur-sm border border-primary/20 z-10">
            {category}
          </span>
        )}

        <div className="p-6">
          <h3 className="text-lg font-heading font-bold text-white mb-2 group-hover:text-primary transition-colors duration-200">
            {title}
          </h3>
          <p className="text-sm text-white/60 leading-relaxed line-clamp-2">
            {description}
          </p>
          {technologies.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {technologies.map((tech, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 text-xs font-medium rounded-md bg-white/5 text-white/50 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
