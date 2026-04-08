import React from 'react';
import { motion } from 'framer-motion';
import { MONTH_THEMES } from '../data/calendarData';
import {
  isRangeStart,
  isRangeEnd,
  isDateInRange,
  isSameDay,
} from '../utils/calendarUtils';
import type { CalendarDay } from '../utils/calendarUtils';

interface DayCellProps {
  day: CalendarDay;
  selectedStart: Date | null;
  selectedEnd: Date | null;
  onDayClick: (date: Date) => void;
  onDayHover: (date: Date | null) => void;
  currentMonth: number;
}

const DayCell: React.FC<DayCellProps> = ({
  day,
  selectedStart,
  selectedEnd,
  onDayClick,
  onDayHover,
  currentMonth,
}) => {
  const theme = MONTH_THEMES[currentMonth];

  if (day.isEmpty) {
    return <div className="aspect-square" />;
  }

  const isStart = isRangeStart(day.date, selectedStart, selectedEnd);
  const isEnd = isRangeEnd(day.date, selectedStart, selectedEnd);
  const inRange = isDateInRange(day.date, selectedStart, selectedEnd) && !isStart && !isEnd;
  const isSingleDay = selectedStart && selectedEnd && isSameDay(selectedStart, selectedEnd) && isSameDay(day.date, selectedStart);
  const isSelected = isStart || isEnd || !!isSingleDay;

  // Sunday = red
  const isSunday = day.date.getDay() === 0;
  const isSaturday = day.date.getDay() === 6;

  let baseTextColor = '#423d37'; // ink-800
  if (isSunday) baseTextColor = '#c1433a';
  if (isSaturday) baseTextColor = '#2d6a9f';
  if (day.isToday && !isSelected) baseTextColor = '#ffffff';

  const getBorderRadius = () => {
    if (isSingleDay || (isStart && isEnd)) return '50%';
    if (isStart) return '50% 0 0 50%';
    if (isEnd) return '0 50% 50% 0';
    return '0';
  };

  return (
    <motion.div
      whileHover={!isSelected ? { scale: 1.05 } : {}}
      whileTap={{ scale: 0.95 }}
      onClick={() => onDayClick(day.date)}
      onMouseEnter={() => onDayHover(day.date)}
      onMouseLeave={() => onDayHover(null)}
      className="relative flex flex-col items-center justify-start cursor-pointer select-none"
      style={{
        background: inRange ? `${theme.accentColor}18` : 'transparent',
        borderRadius: inRange ? 0 : getBorderRadius(),
      }}
    >
      {/* Range background (start/end caps) */}
      {(isStart || isEnd) && !isSingleDay && (
        <div
          className="absolute inset-y-1"
          style={{
            left: isEnd ? 0 : '50%',
            right: isStart ? 0 : '50%',
            background: `${theme.accentColor}18`,
          }}
        />
      )}

      {/* Day number bubble */}
      <div
        className="relative z-10 flex items-center justify-center rounded-full transition-all duration-150"
        style={{
          width: '2rem',
          height: '2rem',
          background: isSelected
            ? theme.accentColor
            : day.isToday
            ? '#c1443a'
            : 'transparent',
          boxShadow: isSelected
            ? `0 2px 8px ${theme.accentColor}60`
            : day.isToday
            ? '0 2px 8px rgba(193,68,58,0.4)'
            : 'none',
          color: isSelected || day.isToday ? '#fff' : baseTextColor,
          fontWeight: isSelected || day.isToday ? 700 : isSunday || isSaturday ? 600 : 400,
          fontSize: '0.8125rem',
        }}
      >
        {day.day}
      </div>

      {/* Holiday dot */}
      {day.holidayName && (
        <div
          className="absolute bottom-0.5 flex items-center justify-center"
          style={{ left: '50%', transform: 'translateX(-50%)' }}
        >
          <div
            className="w-1 h-1 rounded-full"
            style={{
              background:
                day.holidayType === 'federal'
                  ? '#c1433a'
                  : day.holidayType === 'cultural'
                  ? '#c97b2e'
                  : '#6b4c8c',
            }}
            title={day.holidayName}
          />
        </div>
      )}
    </motion.div>
  );
};

export default DayCell;
