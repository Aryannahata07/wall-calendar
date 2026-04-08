import React from 'react';
import { motion } from 'framer-motion';
import { MONTH_THEMES, MONTH_NAMES } from '../data/calendarData';
import { format } from 'date-fns';

interface SelectionSummaryProps {
  currentMonth: number;
  selectedStart: Date | null;
  selectedEnd: Date | null;
  isSelectingRange: boolean;
  notesCount: number;
}

const SelectionSummary: React.FC<SelectionSummaryProps> = ({
  currentMonth,
  selectedStart,
  selectedEnd,
  isSelectingRange,
  notesCount,
}) => {
  const theme = MONTH_THEMES[currentMonth];

  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), currentMonth + 1, 0).getDate();
  const todayNum = today.getMonth() === currentMonth ? today.getDate() : null;

  return (
    <div
      className="flex items-center justify-between px-4 py-2 text-[11px] font-medium"
      style={{
        borderTop: `1px solid rgba(255,255,255,0.07)`,
        color: theme.textColor + '90',
      }}
    >
      <div className="flex items-center gap-3">
        <span>
          {todayNum ? (
            <>
              <span style={{ color: theme.accentColor }}>Day {todayNum}</span>
              <span className="opacity-50"> / {daysInMonth}</span>
            </>
          ) : (
            <span className="opacity-50">{daysInMonth} days</span>
          )}
        </span>
        {notesCount > 0 && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ color: theme.accentColor }}
          >
            {notesCount} note{notesCount !== 1 ? 's' : ''}
          </motion.span>
        )}
      </div>
      <div>
        {isSelectingRange && !selectedEnd ? (
          <motion.span
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            style={{ color: theme.accentColor }}
          >
            Pick end date...
          </motion.span>
        ) : selectedStart ? (
          <span style={{ color: theme.accentColor + 'cc' }}>
            {format(selectedStart, 'MMM d')}
            {selectedEnd && !isSameDay(selectedStart, selectedEnd) ? ` → ${format(selectedEnd, 'MMM d')}` : ''}
          </span>
        ) : (
          <span className="opacity-40">Click to select dates</span>
        )}
      </div>
    </div>
  );
};

function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
}

export default SelectionSummary;
