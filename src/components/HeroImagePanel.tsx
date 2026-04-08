import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MONTH_THEMES, MONTH_NAMES } from '../data/calendarData';
import { Image } from 'lucide-react';

interface HeroImagePanelProps {
  currentMonth: number;
  currentYear: number;
  animationDirection: 'forward' | 'backward';
}

const HeroImagePanel: React.FC<HeroImagePanelProps> = ({
  currentMonth,
  currentYear,
  animationDirection,
}) => {
  const theme = MONTH_THEMES[currentMonth];
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const variants = {
    enter: (dir: 'forward' | 'backward') => ({
      x: dir === 'forward' ? 40 : -40,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: 'forward' | 'backward') => ({
      x: dir === 'forward' ? -40 : 40,
      opacity: 0,
    }),
  };

  return (
    <div className="relative overflow-hidden" style={{ height: '100%', minHeight: 280 }}>
      {/* Background gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${theme.gradient}`}
        style={{ zIndex: 0 }}
      />

      {/* Hero Image */}
      <AnimatePresence custom={animationDirection} mode="wait">
        <motion.div
          key={`img-${currentMonth}-${currentYear}`}
          custom={animationDirection}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0"
          style={{ zIndex: 1 }}
        >
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 shimmer" style={{ zIndex: 2 }} />
          )}
          {imageError ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <Image size={48} className="opacity-20" style={{ color: theme.textColor }} />
            </div>
          ) : (
            <img
              src={theme.image}
              alt={`${MONTH_NAMES[currentMonth]} ${currentYear}`}
              className="w-full h-full object-cover"
              style={{
                opacity: imageLoaded ? 1 : 0,
                transition: 'opacity 0.4s ease',
              }}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
            />
          )}
          {/* Overlay gradient for text readability */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.05) 100%)',
              zIndex: 3,
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Text overlay content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`text-${currentMonth}-${currentYear}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="absolute bottom-0 left-0 right-0 p-5"
          style={{ zIndex: 10 }}
        >
          <div className="flex items-end justify-between">
            <div>
              <p
                className="text-xs font-mono tracking-widest uppercase mb-1 opacity-70"
                style={{ color: theme.textColor }}
              >
                {theme.season} · {theme.mood}
              </p>
              <h1
                className="font-display text-4xl font-bold leading-none"
                style={{ color: theme.textColor }}
              >
                {MONTH_NAMES[currentMonth]}
              </h1>
              <p
                className="font-mono text-sm mt-1 opacity-60"
                style={{ color: theme.textColor }}
              >
                {currentYear}
              </p>
            </div>
            {/* Decorative month number */}
            <div
              className="font-display text-8xl font-bold leading-none opacity-10 select-none"
              style={{ color: theme.textColor }}
            >
              {String(currentMonth + 1).padStart(2, '0')}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default HeroImagePanel;
