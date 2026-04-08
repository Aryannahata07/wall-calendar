import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  format,
  isToday,
  isSameDay,
  isWithinInterval,
  isBefore,
  addMonths,
  subMonths,
  parseISO,
  getDate,
  addDays,
  subDays,
} from 'date-fns';
import { HOLIDAYS } from '../data/calendarData';

export interface CalendarDay {
  date: Date;
  day: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isEmpty: boolean;   // true for non-month filler days
  isFiller: boolean;  // previous/next month overflow
  holidayName?: string;
  holidayType?: 'federal' | 'cultural' | 'observance';
  // day of week: 0 = Monday, 6 = Sunday
  weekdayIndex: number;
}

export interface CalendarWeek {
  days: CalendarDay[];
}

export interface Note {
  id: string;
  content: string;
  color: string;
  createdAt: string;
  startDate?: string;
  endDate?: string;
  isPinned?: boolean;
}

/** Build calendar grid with Monday as first day of week */
export function buildCalendarGrid(year: number, month: number): CalendarWeek[] {
  const monthStart = startOfMonth(new Date(year, month, 1));
  const monthEnd = endOfMonth(monthStart);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // getDay returns 0=Sun..6=Sat; we want Mon=0
  const rawStartDay = getDay(monthStart); // 0=Sun
  // Convert to Mon-first: Mon=0, Tue=1 ... Sun=6
  const startDayMon = (rawStartDay + 6) % 7;
  
  const allCells: CalendarDay[] = [];

  // Leading fillers (previous month's days)
  for (let i = startDayMon - 1; i >= 0; i--) {
    const fillerDate = subDays(monthStart, i + 1);
    const wd = (getDay(fillerDate) + 6) % 7;
    allCells.push({
      date: fillerDate,
      day: getDate(fillerDate),
      isCurrentMonth: false,
      isToday: false,
      isEmpty: false,
      isFiller: true,
      weekdayIndex: wd,
    });
  }

  // Actual days
  for (const date of days) {
    const holiday = HOLIDAYS.find(h => h.month === month && h.day === date.getDate());
    const wd = (getDay(date) + 6) % 7;
    allCells.push({
      date,
      day: date.getDate(),
      isCurrentMonth: true,
      isToday: isToday(date),
      isEmpty: false,
      isFiller: false,
      weekdayIndex: wd,
      holidayName: holiday?.name,
      holidayType: holiday?.type,
    });
  }

  // Trailing fillers — always pad to exactly 42 cells (6 full rows)
  const minCells = 42;
  const totalCells = Math.max(minCells, Math.ceil(allCells.length / 7) * 7);
  let nextDay = addDays(monthEnd, 1);
  while (allCells.length < totalCells) {
    const wd = (getDay(nextDay) + 6) % 7;
    allCells.push({
      date: nextDay,
      day: getDate(nextDay),
      isCurrentMonth: false,
      isToday: false,
      isEmpty: false,
      isFiller: true,
      weekdayIndex: wd,
    });
    nextDay = addDays(nextDay, 1);
  }

  // Group into weeks
  const weeks: CalendarWeek[] = [];
  for (let i = 0; i < allCells.length; i += 7) {
    weeks.push({ days: allCells.slice(i, i + 7) });
  }
  return weeks;
}

export function isDateInRange(date: Date, start: Date | null, end: Date | null): boolean {
  if (!start || !end) return false;
  const s = isBefore(start, end) ? start : end;
  const e = isBefore(start, end) ? end : start;
  return isWithinInterval(date, { start: s, end: e });
}

export function isRangeStart(date: Date, start: Date | null, end: Date | null): boolean {
  if (!start) return false;
  if (!end) return isSameDay(date, start);
  return isSameDay(date, isBefore(start, end) ? start : end);
}

export function isRangeEnd(date: Date, start: Date | null, end: Date | null): boolean {
  if (!start || !end || isSameDay(start, end)) return false;
  return isSameDay(date, isBefore(start, end) ? end : start);
}

export function formatDateKey(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function formatRangeDisplay(start: Date | null, end: Date | null): string {
  if (!start) return '';
  if (!end || isSameDay(start, end)) return format(start, 'MMMM d, yyyy');
  const s = isBefore(start, end) ? start : end;
  const e = isBefore(start, end) ? end : start;
  if (s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear()) {
    return `${format(s, 'MMMM d')} – ${format(e, 'd, yyyy')}`;
  }
  return `${format(s, 'MMM d')} – ${format(e, 'MMM d, yyyy')}`;
}

export function getDaysCount(start: Date | null, end: Date | null): number {
  if (!start || !end) return 0;
  const s = isBefore(start, end) ? start : end;
  const e = isBefore(start, end) ? end : start;
  return eachDayOfInterval({ start: s, end: e }).length;
}

export { addMonths, subMonths, format, isSameDay, parseISO };
