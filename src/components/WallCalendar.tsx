import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, Trash2, Pin, PinOff, X, Check, Edit3, Calendar } from 'lucide-react';
import { useCalendar } from '../hooks/useCalendar';
import { MONTH_THEMES, MONTH_NAMES, DAYS_OF_WEEK } from '../data/calendarData';
import {
  isRangeStart,
  isRangeEnd,
  isDateInRange,
  isSameDay,
  formatRangeDisplay,
  getDaysCount,
  generateId,
} from '../utils/calendarUtils';
import type { Note } from '../utils/calendarUtils';

// ─────────────────────────────────────────────
// NOTE_COLORS
// ─────────────────────────────────────────────
const NOTE_COLORS = [
  { id: 'yellow', bg: '#fffbdd', border: '#f0d800', text: '#7a6c00' },
  { id: 'blue',   bg: '#e8f4ff', border: '#4a90d9', text: '#1a4f7a' },
  { id: 'green',  bg: '#e8fff2', border: '#34b87a', text: '#1a5c3a' },
  { id: 'pink',   bg: '#fff0f6', border: '#f05a7e', text: '#7a1a3a' },
  { id: 'orange', bg: '#fff7e8', border: '#f5a623', text: '#7a4a00' },
];

// ─────────────────────────────────────────────
// NoteCard
// ─────────────────────────────────────────────
const NoteCard: React.FC<{
  note: Note;
  accentColor: string;
  onDelete: () => void;
  onUpdate: (c: string) => void;
  onTogglePin: () => void;
}> = ({ note, accentColor, onDelete, onUpdate, onTogglePin }) => {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(note.content);
  const ref = useRef<HTMLTextAreaElement>(null);
  const cfg = NOTE_COLORS.find(c => c.id === note.color) || NOTE_COLORS[0];

  const startEdit = () => { setEditing(true); setDraft(note.content); setTimeout(() => ref.current?.focus()); };
  const save = () => { if (draft.trim()) onUpdate(draft.trim()); setEditing(false); };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.2 }}
      className="rounded-lg border p-3 mb-2 relative group"
      style={{ background: cfg.bg, borderColor: cfg.border + '55', boxShadow: `0 1px 4px ${cfg.border}20` }}
    >
      {note.isPinned && (
        <div className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full flex items-center justify-center"
          style={{ background: accentColor }}>
          <Pin size={8} color="#fff" />
        </div>
      )}
      {note.startDate && (
        <p className="text-[9px] font-semibold mb-1.5 uppercase tracking-wide"
          style={{ color: cfg.border }}>
          {note.startDate}{note.endDate && note.endDate !== note.startDate ? ` → ${note.endDate}` : ''}
        </p>
      )}
      {editing ? (
        <>
          <textarea
            ref={ref}
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) save(); if (e.key === 'Escape') setEditing(false); }}
            className="w-full resize-none text-xs rounded p-1.5 outline-none border"
            style={{ background: 'rgba(255,255,255,0.7)', borderColor: cfg.border + '60', color: cfg.text, minHeight: 52 }}
          />
          <div className="flex justify-end gap-1 mt-1.5">
            <button onClick={() => setEditing(false)} className="p-1 rounded" style={{ background: 'rgba(0,0,0,0.06)' }}><X size={10} /></button>
            <button onClick={save} className="p-1 rounded" style={{ background: accentColor }}><Check size={10} color="#fff" /></button>
          </div>
        </>
      ) : (
        <p className="text-xs leading-relaxed" style={{ color: cfg.text }}>{note.content}</p>
      )}
      {!editing && (
        <div className="flex items-center justify-between mt-2 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ borderTop: `1px solid ${cfg.border}25`, paddingTop: 6 }}>
          <span className="text-[9px]" style={{ color: cfg.text + '70' }}>
            {new Date(note.createdAt).toLocaleDateString('en', { month:'short', day:'numeric' })}
          </span>
          <div className="flex gap-1">
            <button onClick={onTogglePin} title={note.isPinned ? 'Unpin' : 'Pin'}
              className="w-5 h-5 rounded flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.06)' }}>
              {note.isPinned ? <PinOff size={9} /> : <Pin size={9} />}
            </button>
            <button onClick={startEdit} className="w-5 h-5 rounded flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.06)' }}>
              <Edit3 size={9} />
            </button>
            <button onClick={onDelete} className="w-5 h-5 rounded flex items-center justify-center" style={{ background: 'rgba(220,38,38,0.1)' }}>
              <Trash2 size={9} color="#b91c1c" />
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};

// ─────────────────────────────────────────────
// Main WallCalendar
// ─────────────────────────────────────────────
const WallCalendar: React.FC = () => {
  const cal = useCalendar();
  const theme = MONTH_THEMES[cal.currentMonth];
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [noteColor, setNoteColor] = useState('yellow');
  const [imgLoaded, setImgLoaded] = useState(false);
  const noteRef = useRef<HTMLTextAreaElement>(null);

  const addNote = () => {
    if (noteText.trim()) {
      cal.addNote(noteText.trim(), noteColor);
      setNoteText('');
      setShowNoteForm(false);
    }
  };

  // Image key resets loading state on month change
  const imgKey = `${cal.currentMonth}-${cal.currentYear}`;

  // Number of spiral coils
  const coilCount = 14;

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center py-16 px-4"
      style={{
        backgroundColor: '#d8cfc4',
        backgroundImage: `
          radial-gradient(circle at 50% 20%, rgba(255,255,255,0.4) 0%, rgba(0,0,0,0.15) 100%),
          url("https://www.transparenttextures.com/patterns/wood-pattern.png")
        `,
        backgroundBlendMode: 'normal, multiply'
      }}
    >
      {/* Hanging Nail & Wire Loop */}
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: 420,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: -14, // overlapping wire
        zIndex: 50,
      }}>
        {/* The Nail */}
        <div style={{
          width: 10,
          height: 10,
          borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 35%, #e2e2e2, #7a7a7a)',
          boxShadow: '0 4px 6px rgba(0,0,0,0.5), inset 0 1px 2px rgba(255,255,255,0.8), inset 0 -1px 2px rgba(0,0,0,0.4)',
          position: 'relative',
          zIndex: 52,
        }} />
        
        {/* The Wire / String */}
        <svg width="100" height="40" viewBox="0 0 100 40" style={{ marginTop: -5, zIndex: 51, overflow: 'visible' }}>
          {/* Wire drop shadow */}
          <path d="M 50 5 L 12 40 M 50 5 L 88 40" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="3" strokeLinecap="round" transform="translate(0, 4)" />
          {/* Actual wire */}
          <path d="M 50 5 L 12 40 M 50 5 L 88 40" fill="none" stroke="#5a5a5a" strokeWidth="2.5" strokeLinecap="round" />
          {/* Loop around nail */}
          <path d="M 46 10 Q 50 0 54 10" fill="none" stroke="#5a5a5a" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Calendar Card */}
      <div className="cal-card w-full" style={{ maxWidth: 420, position: 'relative' }}>

        {/* ── Spiral binding ── */}
        <div style={{
          position: 'absolute',
          top: -14,
          left: 0,
          right: 0,
          height: 28,
          zIndex: 40,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 12px',
          pointerEvents: 'none',
        }}>
          {/* Full-width wire bar behind the coils */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: 0,
            right: 0,
            height: 3,
            background: 'linear-gradient(to right, #888, #ccc, #999, #bbb, #888)',
            transform: 'translateY(-50%)',
            zIndex: 0,
          }} />
          {Array.from({ length: coilCount }).map((_, i) => (
            <div key={i} style={{
              width: 16,
              height: 26,
              borderRadius: 8,
              border: '2.5px solid',
              borderColor: '#999',
              background: `radial-gradient(circle at 35% 35%, #ddd, #888)`,
              position: 'relative',
              zIndex: 1,
              boxShadow: '0 1px 3px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.4)',
              flexShrink: 0,
            }} />
          ))}
        </div>

        {/* ── Punch holes in card top ── */}
        <div style={{
          height: 14,
          background: '#f5f5f5',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 20px',
        }}>
          {Array.from({ length: coilCount }).map((_, i) => (
            <div key={i} style={{
              width: 10, height: 10,
              borderRadius: '50%',
              background: '#ddd',
              boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.2)',
            }} />
          ))}
        </div>

        {/* ── Hero Image ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={imgKey}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="hero-wrap"
            style={{ height: 240, position: 'relative' }}
          >
            {/* Loading placeholder */}
            {!imgLoaded && (
              <div style={{
                position: 'absolute', inset: 0,
                background: `linear-gradient(135deg, ${theme.accentColor}44, ${theme.accentDark}22)`,
              }} />
            )}
            <img
              src={theme.image}
              alt={`${MONTH_NAMES[cal.currentMonth]} ${cal.currentYear}`}
              className="hero-img"
              style={{ opacity: imgLoaded ? 1 : 0, transition: 'opacity 0.4s' }}
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgLoaded(true)}
            />

            {/* ── Chevron wave cut at bottom of image ── */}
            {/* Two overlapping chevron shapes in the accent colour */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 10 }}>
              <svg viewBox="0 0 420 76" width="100%" height="76" preserveAspectRatio="none"
                style={{ display: 'block' }}>
                {/* Back chevron — slightly darker */}
                <polygon
                  points="0,76 0,40 130,76 210,30 290,76 420,40 420,76"
                  fill={theme.accentDark}
                />
                {/* Front chevron — lighter */}
                <polygon
                  points="0,76 0,52 130,76 210,42 290,76 420,52 420,76"
                  fill={theme.accentColor}
                />
              </svg>

              {/* Year + Month name on the chevron */}
              <div style={{
                position: 'absolute',
                bottom: 6,
                right: 20,
                textAlign: 'right',
                color: '#ffffff',
                lineHeight: 1.1,
                zIndex: 20,
              }}>
                <div style={{ fontSize: 13, fontWeight: 400, letterSpacing: '0.04em', opacity: 0.9 }}>
                  {cal.currentYear}
                </div>
                <div style={{
                  fontSize: 26,
                  fontWeight: 900,
                  fontFamily: 'Montserrat, Inter, sans-serif',
                  letterSpacing: '-0.01em',
                  textTransform: 'uppercase',
                }}>
                  {MONTH_NAMES[cal.currentMonth]}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ── Navigation arrows (overlaid on hero) ── */}
        <div style={{
          position: 'absolute',
          top: 54, // below binding strip
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'space-between',
          padding: '0 8px',
          zIndex: 20,
          pointerEvents: 'none',
        }}>
          <motion.button
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={cal.goToPrevMonth}
            style={{
              pointerEvents: 'all',
              width: 32, height: 32,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.22)',
              border: '1px solid rgba(255,255,255,0.35)',
              color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              backdropFilter: 'blur(4px)',
            }}
          >
            <ChevronLeft size={16} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={cal.goToToday}
            style={{
              pointerEvents: 'all',
              height: 32, padding: '0 12px',
              borderRadius: 16,
              background: 'rgba(255,255,255,0.22)',
              border: '1px solid rgba(255,255,255,0.35)',
              color: '#fff',
              fontSize: 11, fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: 4,
              cursor: 'pointer',
              backdropFilter: 'blur(4px)',
            }}
          >
            <Calendar size={11} />Today
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={cal.goToNextMonth}
            style={{
              pointerEvents: 'all',
              width: 32, height: 32,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.22)',
              border: '1px solid rgba(255,255,255,0.35)',
              color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              backdropFilter: 'blur(4px)',
            }}
          >
            <ChevronRight size={16} />
          </motion.button>
        </div>

        {/* ── Bottom panel: Notes + Calendar Grid ── */}
        <div style={{
          background: '#ffffff',
          display: 'flex',
          gap: 0,
          padding: '14px 16px 16px',
          minHeight: 200,
        }}>
          {/* ── Notes column ── */}
          <div style={{ width: 110, flexShrink: 0, paddingRight: 12, borderRight: '1px solid #ebebeb' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <p style={{ fontSize: 10, fontWeight: 700, color: '#666', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Notes
              </p>
              <motion.button
                whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}
                onClick={() => { setShowNoteForm(true); setTimeout(() => noteRef.current?.focus()); }}
                style={{
                  width: 18, height: 18, borderRadius: '50%',
                  background: theme.accentColor,
                  border: 'none', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
                title="Add note"
              >
                <Plus size={10} color="#fff" />
              </motion.button>
            </div>

            {/* Ruled lines (like a notes pad) */}
            {cal.notes.length === 0 ? (
              Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="note-line" />
              ))
            ) : (
              <div className="slim-scroll" style={{ maxHeight: 180, overflowY: 'auto' }}>
                <AnimatePresence>
                  {cal.notes.map(note => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      accentColor={theme.accentColor}
                      onDelete={() => cal.deleteNote(note.id)}
                      onUpdate={c => cal.updateNote(note.id, c)}
                      onTogglePin={() => cal.togglePinNote(note.id)}
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}

            {/* Note input form */}
            <AnimatePresence>
              {showNoteForm && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  style={{ overflow: 'hidden', marginTop: 6 }}
                >
                  <textarea
                    ref={noteRef}
                    value={noteText}
                    onChange={e => setNoteText(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) addNote();
                      if (e.key === 'Escape') { setNoteText(''); setShowNoteForm(false); }
                    }}
                    placeholder="Note..."
                    style={{
                      width: '100%', resize: 'none', fontSize: 11,
                      border: `1px solid ${theme.accentColor}60`,
                      borderRadius: 6, padding: '6px 8px',
                      outline: 'none', fontFamily: 'inherit',
                      background: NOTE_COLORS.find(c => c.id === noteColor)?.bg,
                      color: '#333',
                      minHeight: 52,
                    }}
                    rows={3}
                  />
                  {/* Color dots */}
                  <div style={{ display: 'flex', gap: 4, marginTop: 4, marginBottom: 4 }}>
                    {NOTE_COLORS.map(c => (
                      <button
                        key={c.id}
                        onClick={() => setNoteColor(c.id)}
                        style={{
                          width: 12, height: 12, borderRadius: '50%',
                          background: c.bg, border: `2px solid ${noteColor === c.id ? c.border : 'transparent'}`,
                          cursor: 'pointer', flexShrink: 0,
                        }}
                      />
                    ))}
                  </div>
                  {/* If a range is selected, show it */}
                  {cal.selectedStart && (
                    <p style={{ fontSize: 9, color: theme.accentColor, marginBottom: 4 }}>
                      📅 {formatRangeDisplay(cal.selectedStart, cal.actualEnd || cal.selectedStart)}
                    </p>
                  )}
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button
                      onClick={() => { setNoteText(''); setShowNoteForm(false); }}
                      style={{
                        flex: 1, fontSize: 10, padding: '4px 0',
                        borderRadius: 4, border: '1px solid #ddd',
                        background: '#f5f5f5', cursor: 'pointer', color: '#666',
                      }}
                    >Cancel</button>
                    <button
                      onClick={addNote}
                      disabled={!noteText.trim()}
                      style={{
                        flex: 1, fontSize: 10, padding: '4px 0',
                        borderRadius: 4, border: 'none',
                        background: noteText.trim() ? theme.accentColor : '#ddd',
                        color: '#fff', cursor: noteText.trim() ? 'pointer' : 'default',
                        fontWeight: 600,
                      }}
                    >Save</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Selection status */}
            {(cal.selectedStart || cal.isSelectingRange) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  marginTop: 8, padding: '6px 8px',
                  borderRadius: 6,
                  background: theme.accentColor + '15',
                  border: `1px solid ${theme.accentColor}35`,
                }}
              >
                <p style={{ fontSize: 9, fontWeight: 600, color: theme.accentColor, marginBottom: 2 }}>
                  {cal.isSelectingRange && !cal.actualEnd
                    ? '→ Pick end date'
                    : formatRangeDisplay(cal.selectedStart, cal.actualEnd)}
                </p>
                {getDaysCount(cal.selectedStart, cal.actualEnd) > 1 && (
                  <p style={{ fontSize: 9, color: '#888' }}>
                    {getDaysCount(cal.selectedStart, cal.actualEnd)} days
                  </p>
                )}
                <button
                  onClick={cal.clearSelection}
                  style={{
                    marginTop: 4, fontSize: 9, color: '#999',
                    background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                    textDecoration: 'underline',
                  }}
                >
                  Clear
                </button>
              </motion.div>
            )}
          </div>

          {/* ── Calendar Grid ── */}
          <div style={{ flex: 1, paddingLeft: 12 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={`${cal.currentMonth}-${cal.currentYear}`}
                initial={{ opacity: 0, x: cal.animationDirection === 'forward' ? 16 : -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: cal.animationDirection === 'forward' ? -16 : 16 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              >
                <table className="cal-table">
                  <thead>
                    <tr>
                      {DAYS_OF_WEEK.map((d, i) => (
                        <th key={d} className="cal-th" style={{
                          color: i === 5
                            ? theme.accentColor          // SAT
                            : i === 6
                              ? '#e05252'                // SUN
                              : '#555',
                        }}>
                          {d}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {cal.weeks.map((week, wi) => (
                      <tr key={wi}>
                        {week.days.map((day, di) => {
                          const isSat = day.weekdayIndex === 5;
                          const isSun = day.weekdayIndex === 6;

                          const isStart = isRangeStart(day.date, cal.selectedStart, cal.selectedEnd);
                          const isEnd   = isRangeEnd(day.date, cal.selectedStart, cal.selectedEnd);
                          const inRange = !day.isFiller && isDateInRange(day.date, cal.selectedStart, cal.selectedEnd) && !isStart && !isEnd;
                          const isSingle = cal.selectedStart && cal.selectedEnd &&
                            isSameDay(cal.selectedStart, cal.selectedEnd) &&
                            isSameDay(day.date, cal.selectedStart);
                          const isSelected = !day.isFiller && (isStart || isEnd || !!isSingle);

                          // Text color
                          const textColor = day.isFiller
                            ? '#ccc'
                            : isSelected
                              ? '#fff'
                              : day.isToday
                                ? '#fff'
                                : isSat
                                  ? theme.accentColor
                                  : isSun
                                    ? '#e05252'
                                    : '#333';

                          // Background of the number bubble
                          const numBg = isSelected
                            ? theme.accentColor
                            : day.isToday && !isSelected
                              ? '#555'
                              : 'transparent';

                          // Range background - full cell width
                          const rangeBgStyle: React.CSSProperties = inRange ? {
                            position: 'absolute',
                            top: '50%',
                            left: 0,
                            right: 0,
                            height: 26,
                            transform: 'translateY(-50%)',
                            background: theme.accentColor + '22',
                            zIndex: 0,
                          } : {};

                          // Cap backgrounds for start/end
                          let capBgStyle: React.CSSProperties = {};
                          if (isStart && !isSingle) {
                            capBgStyle = {
                              position: 'absolute',
                              top: '50%',
                              left: '50%',
                              right: 0,
                              height: 26,
                              transform: 'translateY(-50%)',
                              background: theme.accentColor + '22',
                              zIndex: 0,
                            };
                          } else if (isEnd && !isSingle) {
                            capBgStyle = {
                              position: 'absolute',
                              top: '50%',
                              left: 0,
                              right: '50%',
                              height: 26,
                              transform: 'translateY(-50%)',
                              background: theme.accentColor + '22',
                              zIndex: 0,
                            };
                          }

                          return (
                            <td
                              key={di}
                              className="cal-td"
                              style={{ position: 'relative' }}
                              onClick={() => !day.isFiller && cal.handleDayClick(day.date)}
                              onMouseEnter={() => !day.isFiller && cal.handleDayHover(day.date)}
                              onMouseLeave={() => cal.handleDayHover(null)}
                            >
                              {/* Range fill */}
                              {inRange && <div style={rangeBgStyle} />}
                              {(isStart || isEnd) && !isSingle && <div style={capBgStyle} />}

                              <span
                                className="cal-day-num"
                                style={{
                                  position: 'relative',
                                  zIndex: 1,
                                  background: numBg,
                                  color: textColor,
                                  fontWeight: isSelected || day.isToday
                                    ? 700
                                    : day.isFiller ? 400 : 500,
                                  boxShadow: isSelected ? `0 2px 6px ${theme.accentColor}55` : 'none',
                                }}
                              >
                                {day.day || ''}
                              </span>

                              {/* Holiday dot */}
                              {day.holidayName && !day.isFiller && (
                                <span style={{
                                  position: 'absolute',
                                  bottom: 2,
                                  left: '50%',
                                  transform: 'translateX(-50%)',
                                  width: 3, height: 3,
                                  borderRadius: '50%',
                                  background: day.holidayType === 'federal'
                                    ? '#e05252'
                                    : theme.accentColor,
                                  display: 'block',
                                  zIndex: 2,
                                }}
                                  title={day.holidayName}
                                />
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Holiday legend */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8, paddingLeft: 2 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#e05252' }} />
                    <span style={{ fontSize: 9, color: '#aaa', fontWeight: 500 }}>Federal</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <div style={{ width: 5, height: 5, borderRadius: '50%', background: theme.accentColor }} />
                    <span style={{ fontSize: 9, color: '#aaa', fontWeight: 500 }}>Holiday</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginLeft: 'auto' }}>
                    <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#555' }} />
                    <span style={{ fontSize: 9, color: '#aaa', fontWeight: 500 }}>Today</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ── Selecting hint bar ── */}
        {cal.isSelectingRange && !cal.actualEnd && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{
              background: theme.accentColor,
              color: '#fff',
              textAlign: 'center',
              fontSize: 11,
              fontWeight: 600,
              padding: '6px 0',
            }}
          >
            Click an end date to complete your selection
          </motion.div>
        )}
      </div>

      {/* Caption below card */}
      <p style={{
        marginTop: 20,
        fontSize: 11,
        color: '#999',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        fontWeight: 600,
      }}>
        {MONTH_NAMES[cal.currentMonth]} {cal.currentYear} · Wall Calendar
      </p>
    </div>
  );
};

export default WallCalendar;
