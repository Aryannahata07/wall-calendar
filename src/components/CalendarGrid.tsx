import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DAYS_OF_WEEK, MONTH_THEMES } from '../data/calendarData';
import DayCell from './DayCell';
import type { CalendarWeek } from '../utils/calendarUtils';

interface CalendarGridProps {
  weeks: CalendarWeek[];
  currentMonth: number;
  currentYear: number;
  selectedStart: Date | null;
  selectedEnd: Date | null;
  animationDirection: 'forward' | 'backward';
  onDayClick: (date: Date) => void;
  onDayHover: (date: Date | null) => void;
}

const CalendarGrid: React.FC<CalendarGridProps> = ({
  weeks,
  currentMonth,
  currentYear,
  selectedStart,
  selectedEnd,
  animationDirection,
  onDayClick,
  onDayHover,
}) => {
  const theme = MONTH_THEMES[currentMonth];

  const gridVariants = {
    enter: (dir: 'forward' | 'backward') => ({
      opacity: 0,
      x: dir === 'forward' ? 30 : -30,
    }),
    center: { opacity: 1, x: 0 },
    exit: (dir: 'forward' | 'backward') => ({
      opacity: 0,
      x: dir === 'forward' ? -30 : 30,
    }),
  };

  return (
    <div className="px-3 pb-3">
      {/* Day labels */}
      <div className="grid grid-cols-7 mb-1">
        {DAYS_OF_WEEK.map((d, i) => (
          <div
            key={d}
            className="text-center py-1 text-[10px] font-semibold tracking-wider uppercase"
            style={{
              color:
                i === 0
                  ? '#c1433a'
                  : i === 6
                  ? '#2d6a9f'
                  : theme.accentColor + 'cc',
            }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Calendar weeks */}
      <AnimatePresence custom={animationDirection} mode="wait">
        <motion.div
          key={`grid-${currentMonth}-${currentYear}`}
          custom={animationDirection}
          variants={gridVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
        >
          {weeks.map((week, wi) => (
            <div key={wi} className="grid grid-cols-7 mb-0.5">
              {week.days.map((day, di) => (
                <DayCell
                  key={di}
                  day={day}
                  selectedStart={selectedStart}
                  selectedEnd={selectedEnd}
                  onDayClick={onDayClick}
                  onDayHover={onDayHover}
                  currentMonth={currentMonth}
                />
              ))}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Holiday legend */}
      <div className="flex items-center gap-3 mt-3 px-1">
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-[#c1433a]" />
          <span className="text-[9px] opacity-40 font-medium" style={{ color: theme.textColor }}>Federal</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-[#c97b2e]" />
          <span className="text-[9px] opacity-40 font-medium" style={{ color: theme.textColor }}>Cultural</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-[#6b4c8c]" />
          <span className="text-[9px] opacity-40 font-medium" style={{ color: theme.textColor }}>Observance</span>
        </div>
        <span className="ml-auto text-[9px] opacity-30 font-mono" style={{ color: theme.textColor }}>* varies by year</span>
      </div>
    </div>
  );
};

export default CalendarGrid;
