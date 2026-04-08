import { useState, useEffect, useCallback } from 'react';
import {
  buildCalendarGrid,
  formatDateKey,
  generateId,
  addMonths,
  subMonths,
  isSameDay,
} from '../utils/calendarUtils';
import type { CalendarWeek, Note } from '../utils/calendarUtils';

const STORAGE_KEY = 'wall-calendar-notes-v3';

function loadNotes(): Record<string, Note[]> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveNotes(notes: Record<string, Note[]>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch { /* ignore */ }
}

export function useCalendar() {
  const today = new Date();

  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [selectedStart, setSelectedStart] = useState<Date | null>(null);
  const [selectedEnd, setSelectedEnd] = useState<Date | null>(null);
  const [isSelectingRange, setIsSelectingRange] = useState(false);
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const [notes, setNotes] = useState<Record<string, Note[]>>(loadNotes);
  const [animationDirection, setAnimationDirection] = useState<'forward' | 'backward'>('forward');

  const weeks = buildCalendarGrid(currentYear, currentMonth);
  const monthKey = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`;

  useEffect(() => { saveNotes(notes); }, [notes]);

  const goToNextMonth = useCallback(() => {
    setAnimationDirection('forward');
    const next = addMonths(new Date(currentYear, currentMonth, 1), 1);
    setCurrentYear(next.getFullYear());
    setCurrentMonth(next.getMonth());
    setSelectedStart(null);
    setSelectedEnd(null);
    setIsSelectingRange(false);
    setHoverDate(null);
  }, [currentYear, currentMonth]);

  const goToPrevMonth = useCallback(() => {
    setAnimationDirection('backward');
    const prev = subMonths(new Date(currentYear, currentMonth, 1), 1);
    setCurrentYear(prev.getFullYear());
    setCurrentMonth(prev.getMonth());
    setSelectedStart(null);
    setSelectedEnd(null);
    setIsSelectingRange(false);
    setHoverDate(null);
  }, [currentYear, currentMonth]);

  const goToToday = useCallback(() => {
    const cur = new Date(currentYear, currentMonth);
    const tgt = new Date(today.getFullYear(), today.getMonth());
    setAnimationDirection(cur < tgt ? 'forward' : 'backward');
    setCurrentYear(today.getFullYear());
    setCurrentMonth(today.getMonth());
    setSelectedStart(null);
    setSelectedEnd(null);
    setIsSelectingRange(false);
  }, [currentYear, currentMonth]);

  const handleDayClick = useCallback((date: Date) => {
    if (!isSelectingRange || !selectedStart) {
      setSelectedStart(date);
      setSelectedEnd(null);
      setIsSelectingRange(true);
    } else {
      if (isSameDay(date, selectedStart)) {
        setSelectedEnd(date);
        setIsSelectingRange(false);
      } else {
        setSelectedEnd(date);
        setIsSelectingRange(false);
      }
    }
  }, [isSelectingRange, selectedStart]);

  const handleDayHover = useCallback((date: Date | null) => {
    if (isSelectingRange) setHoverDate(date);
  }, [isSelectingRange]);

  const clearSelection = useCallback(() => {
    setSelectedStart(null);
    setSelectedEnd(null);
    setIsSelectingRange(false);
    setHoverDate(null);
  }, []);

  const addNote = useCallback((content: string, color: string) => {
    const note: Note = {
      id: generateId(),
      content,
      color,
      createdAt: new Date().toISOString(),
      startDate: selectedStart ? formatDateKey(selectedStart) : undefined,
      endDate: selectedEnd ? formatDateKey(selectedEnd) : undefined,
    };
    setNotes(prev => ({ ...prev, [monthKey]: [...(prev[monthKey] || []), note] }));
  }, [monthKey, selectedStart, selectedEnd]);

  const deleteNote = useCallback((id: string) => {
    setNotes(prev => ({ ...prev, [monthKey]: (prev[monthKey] || []).filter(n => n.id !== id) }));
  }, [monthKey]);

  const updateNote = useCallback((id: string, content: string) => {
    setNotes(prev => ({
      ...prev,
      [monthKey]: (prev[monthKey] || []).map(n => n.id === id ? { ...n, content } : n),
    }));
  }, [monthKey]);

  const togglePinNote = useCallback((id: string) => {
    setNotes(prev => ({
      ...prev,
      [monthKey]: (prev[monthKey] || []).map(n => n.id === id ? { ...n, isPinned: !n.isPinned } : n),
    }));
  }, [monthKey]);

  const currentNotes = notes[monthKey] || [];
  const sortedNotes = [
    ...currentNotes.filter(n => n.isPinned),
    ...currentNotes.filter(n => !n.isPinned),
  ];

  const effectiveEnd = isSelectingRange && hoverDate && selectedStart ? hoverDate : selectedEnd;

  return {
    currentYear, currentMonth, selectedStart,
    selectedEnd: effectiveEnd,
    actualEnd: selectedEnd,
    isSelectingRange, hoverDate, weeks, monthKey,
    animationDirection, notes: sortedNotes, today,
    goToNextMonth, goToPrevMonth, goToToday,
    handleDayClick, handleDayHover, clearSelection,
    addNote, deleteNote, updateNote, togglePinNote,
  };
}
