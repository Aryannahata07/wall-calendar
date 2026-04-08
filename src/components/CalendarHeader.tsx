import React from 'react';
import { ChevronLeft, ChevronRight, Calendar, Target } from 'lucide-react';
import { MONTH_NAMES, MONTH_THEMES } from '../data/calendarData';
import { motion } from 'framer-motion';

interface CalendarHeaderProps {
  currentYear: number;
  currentMonth: number;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  isSelectingRange: boolean;
}

const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  currentYear,
  currentMonth,
  onPrev,
  onNext,
  onToday,
  isSelectingRange,
}) => {
  const theme = MONTH_THEMES[currentMonth];

  return (
    <div className="flex items-center justify-between px-4 py-3">
      {/* Nav buttons */}
      <div className="flex items-center gap-1">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onPrev}
          className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
          style={{
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.12)',
            color: theme.textColor,
          }}
          aria-label="Previous month"
        >
          <ChevronLeft size={16} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
          className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
          style={{
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.12)',
            color: theme.textColor,
          }}
          aria-label="Next month"
        >
          <ChevronRight size={16} />
        </motion.button>
      </div>

      {/* Month/Year display */}
      <div className="flex flex-col items-center">
        <motion.h2
          key={`${currentYear}-${currentMonth}`}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="font-display text-xl font-bold leading-tight"
          style={{ color: theme.textColor }}
        >
          {MONTH_NAMES[currentMonth]}
        </motion.h2>
        <motion.span
          key={currentYear}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs font-mono tracking-widest opacity-60"
          style={{ color: theme.textColor }}
        >
          {currentYear}
        </motion.span>
      </div>

      {/* Today + Range indicator */}
      <div className="flex items-center gap-1">
        {isSelectingRange && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium"
            style={{
              background: theme.badgeColor,
              color: theme.accentColor,
              border: `1px solid ${theme.accentColor}40`,
            }}
          >
            <Target size={10} />
            <span>Selecting</span>
          </motion.div>
        )}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onToday}
          className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200"
          style={{
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.12)',
            color: theme.textColor,
          }}
        >
          <Calendar size={10} />
          <span>Today</span>
        </motion.button>
      </div>
    </div>
  );
};

export default CalendarHeader;
