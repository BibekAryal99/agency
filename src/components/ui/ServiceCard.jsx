import { useRef, useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaCode, FaPalette, FaGlobe, FaChartLine, FaMobileScreen, FaShield,
  FaBolt, FaChartBar, FaUsers, FaGear, FaCamera, FaMusic,
  FaDatabase, FaCloud, FaLock, FaEnvelope, FaMagnifyingGlass, FaPenNib,
  FaLayerGroup, FaMicrochip, FaServer, FaWandMagicSparkles, FaCartShopping,
  FaBullhorn, FaTableCells, FaFileLines, FaBrain,
} from 'react-icons/fa6';
import { cn } from '../../utils/cn';
import { Badge } from './Badge';

const iconMap = {
  code: FaCode, code2: FaCode, palette: FaPalette, globe: FaGlobe,
  trending: FaChartLine, trendingup: FaChartLine,
  smartphone: FaMobileScreen, shield: FaShield, zap: FaBolt,
  analytics: FaChartBar, barchart3: FaChartBar,
  users: FaUsers, settings: FaGear, camera: FaCamera, music: FaMusic,
  database: FaDatabase, cloud: FaCloud, lock: FaLock, mail: FaEnvelope,
  search: FaMagnifyingGlass, design: FaPenNib, layers: FaLayerGroup, cpu: FaMicrochip,
  server: FaServer, sparkles: FaWandMagicSparkles, shoppingcart: FaCartShopping,
  megaphone: FaBullhorn, grid3x3: FaTableCells, filetext: FaFileLines,
  brain: FaBrain,
};

export function ServiceCard({
  icon = 'code',
  title,
  description,
  features = [],
  className,
}) {
  const cardRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const IconComponent = iconMap[icon] || FaCode;

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotate({ x: y * -10, y: x * 10 });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setRotate({ x: 0, y: 0 });
  }, []);

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      style={{ perspective: 1000 }}
      className={cn('group relative', className)}
    >
      <motion.div
        animate={{ rotateX: rotate.x, rotateY: rotate.y }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative h-full p-8 rounded-2xl glass glass-hover transition-colors duration-300"
      >
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 gradient-border pointer-events-none" />

        <div className="relative z-10 flex flex-col h-full">
          <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-300">
            <IconComponent className="w-7 h-7 text-primary" />
          </div>

          <h3 className="text-xl font-heading font-bold text-white mb-3">
            {title}
          </h3>

          <p className="text-white/60 leading-relaxed mb-6 flex-1">
            {description}
          </p>

          {features.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-auto">
              {features.map((feature, i) => (
                <Badge key={i} variant="secondary" size="sm">
                  {feature}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
