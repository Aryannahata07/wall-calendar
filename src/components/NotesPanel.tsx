import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Pin, PinOff, Edit3, Check, X, StickyNote } from 'lucide-react';
import { MONTH_THEMES } from '../data/calendarData';
import { formatRangeDisplay, getDaysCount } from '../utils/calendarUtils';
import type { Note } from '../utils/calendarUtils';

const NOTE_COLORS = [
  { id: 'amber', bg: '#fef3c7', border: '#f59e0b', text: '#92400e' },
  { id: 'blue', bg: '#dbeafe', border: '#3b82f6', text: '#1e3a5f' },
  { id: 'green', bg: '#d1fae5', border: '#10b981', text: '#064e3b' },
  { id: 'pink', bg: '#fce7f3', border: '#ec4899', text: '#831843' },
  { id: 'purple', bg: '#ede9fe', border: '#8b5cf6', text: '#4c1d95' },
  { id: 'red', bg: '#fee2e2', border: '#ef4444', text: '#7f1d1d' },
];

interface NotesPanelProps {
  notes: Note[];
  currentMonth: number;
  selectedStart: Date | null;
  selectedEnd: Date | null;
  isSelectingRange: boolean;
  onAddNote: (content: string, color: string) => void;
  onDeleteNote: (id: string) => void;
  onUpdateNote: (id: string, content: string) => void;
  onTogglePin: (id: string) => void;
  onClearSelection: () => void;
}

const NoteCard: React.FC<{
  note: Note;
  onDelete: () => void;
  onUpdate: (content: string) => void;
  onTogglePin: () => void;
}> = ({ note, onDelete, onUpdate, onTogglePin }) => {
  const [editing, setEditing] = useState(false);
  const [editContent, setEditContent] = useState(note.content);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const colorConfig = NOTE_COLORS.find(c => c.id === note.color) || NOTE_COLORS[0];

  const handleEdit = () => {
    setEditing(true);
    setEditContent(note.content);
    setTimeout(() => textareaRef.current?.focus(), 50);
  };

  const handleSave = () => {
    if (editContent.trim()) {
      onUpdate(editContent.trim());
    }
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleSave();
    if (e.key === 'Escape') {
      setEditContent(note.content);
      setEditing(false);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.97 }}
      transition={{ duration: 0.25 }}
      className="rounded-xl border p-3 group relative"
      style={{
        background: colorConfig.bg,
        borderColor: colorConfig.border + '40',
        boxShadow: `0 2px 8px ${colorConfig.border}15`,
      }}
    >
      {/* Date range badge */}
      {note.startDate && (
        <div
          className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full mb-2"
          style={{
            background: colorConfig.border + '20',
            color: colorConfig.text,
          }}
        >
          <span>📅</span>
          <span>
            {note.startDate}
            {note.endDate && note.endDate !== note.startDate ? ` → ${note.endDate}` : ''}
          </span>
        </div>
      )}

      {/* Pin badge */}
      {note.isPinned && (
        <div className="absolute -top-1.5 -right-1.5">
          <div
            className="w-5 h-5 rounded-full flex items-center justify-center"
            style={{ background: colorConfig.border, color: '#fff' }}
          >
            <Pin size={10} />
          </div>
        </div>
      )}

      {/* Content */}
      {editing ? (
        <div>
          <textarea
            ref={textareaRef}
            value={editContent}
            onChange={e => setEditContent(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full resize-none text-sm rounded-lg p-2 outline-none border"
            style={{
              background: 'rgba(255,255,255,0.7)',
              borderColor: colorConfig.border + '60',
              color: colorConfig.text,
              minHeight: '60px',
            }}
            placeholder="Write your note..."
          />
          <div className="flex gap-1 mt-1.5 justify-end">
            <motion.button
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={() => { setEditContent(note.content); setEditing(false); }}
              className="p-1.5 rounded-lg transition-colors"
              style={{ background: 'rgba(0,0,0,0.08)', color: colorConfig.text }}
            >
              <X size={12} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={handleSave}
              className="p-1.5 rounded-lg transition-colors"
              style={{ background: colorConfig.border, color: '#fff' }}
            >
              <Check size={12} />
            </motion.button>
          </div>
        </div>
      ) : (
        <p
          className="text-sm leading-relaxed whitespace-pre-wrap"
          style={{ color: colorConfig.text }}
        >
          {note.content}
        </p>
      )}

      {/* Actions */}
      {!editing && (
        <div className="flex items-center justify-between mt-2 pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-150"
          style={{ borderTop: `1px solid ${colorConfig.border}25` }}
        >
          <span className="text-[10px]" style={{ color: colorConfig.text + '80' }}>
            {new Date(note.createdAt).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
          </span>
          <div className="flex gap-1">
            <motion.button
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              onClick={onTogglePin}
              className="p-1 rounded-lg transition-colors"
              style={{ background: 'rgba(0,0,0,0.06)', color: colorConfig.text }}
              title={note.isPinned ? 'Unpin' : 'Pin'}
            >
              {note.isPinned ? <PinOff size={11} /> : <Pin size={11} />}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              onClick={handleEdit}
              className="p-1 rounded-lg transition-colors"
              style={{ background: 'rgba(0,0,0,0.06)', color: colorConfig.text }}
              title="Edit"
            >
              <Edit3 size={11} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              onClick={onDelete}
              className="p-1 rounded-lg transition-colors"
              style={{ background: 'rgba(220,38,38,0.1)', color: '#991b1b' }}
              title="Delete"
            >
              <Trash2 size={11} />
            </motion.button>
          </div>
        </div>
      )}
    </motion.div>
  );
};

const NotesPanel: React.FC<NotesPanelProps> = ({
  notes,
  currentMonth,
  selectedStart,
  selectedEnd,
  isSelectingRange,
  onAddNote,
  onDeleteNote,
  onUpdateNote,
  onTogglePin,
  onClearSelection,
}) => {
  const theme = MONTH_THEMES[currentMonth];
  const [newNote, setNewNote] = useState('');
  const [selectedColor, setSelectedColor] = useState('amber');
  const [isAdding, setIsAdding] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const daysCount = getDaysCount(selectedStart, selectedEnd);

  const handleAdd = () => {
    if (newNote.trim()) {
      onAddNote(newNote.trim(), selectedColor);
      setNewNote('');
      setIsAdding(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleAdd();
    if (e.key === 'Escape') {
      setNewNote('');
      setIsAdding(false);
    }
  };

  return (
    <div className="flex flex-col h-full" style={{ color: theme.textColor }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="flex items-center gap-2">
          <StickyNote size={14} style={{ color: theme.accentColor }} />
          <span className="text-sm font-semibold">Notes</span>
          {notes.length > 0 && (
            <span
              className="text-xs px-1.5 py-0.5 rounded-full font-bold"
              style={{ background: theme.accentColor + '28', color: theme.accentColor }}
            >
              {notes.length}
            </span>
          )}
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => { setIsAdding(true); setTimeout(() => textareaRef.current?.focus(), 50); }}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all"
          style={{
            background: theme.accentColor + '22',
            border: `1px solid ${theme.accentColor}40`,
            color: theme.accentColor,
          }}
        >
          <Plus size={12} />
          Add Note
        </motion.button>
      </div>

      {/* Selection Banner */}
      {(selectedStart || isSelectingRange) && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mx-3 mt-3 rounded-xl px-3 py-2.5"
          style={{
            background: theme.accentColor + '18',
            border: `1px solid ${theme.accentColor}30`,
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold" style={{ color: theme.accentColor }}>
                {isSelectingRange && !selectedEnd
                  ? '📍 Click end date to complete range...'
                  : formatRangeDisplay(selectedStart, selectedEnd)}
              </p>
              {daysCount > 1 && (
                <p className="text-[10px] mt-0.5 opacity-60">
                  {daysCount} days selected
                </p>
              )}
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClearSelection}
              className="w-6 h-6 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.1)' }}
            >
              <X size={10} />
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Add Note Form */}
      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-3 mt-3"
          >
            <div
              className="rounded-xl p-3 border"
              style={{
                background: 'rgba(255,255,255,0.06)',
                borderColor: 'rgba(255,255,255,0.12)',
              }}
            >
              <textarea
                ref={textareaRef}
                value={newNote}
                onChange={e => setNewNote(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Write a note... (Ctrl+Enter to save)"
                className="w-full resize-none text-sm rounded-lg p-2 outline-none border bg-transparent placeholder-opacity-40"
                style={{
                  color: theme.textColor,
                  borderColor: 'rgba(255,255,255,0.1)',
                  minHeight: '64px',
                }}
                rows={3}
              />
              {/* Color picker */}
              <div className="flex items-center gap-1.5 mt-2 mb-2">
                <span className="text-[10px] opacity-50">Color:</span>
                {NOTE_COLORS.map(c => (
                  <motion.button
                    key={c.id}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedColor(c.id)}
                    className="w-4 h-4 rounded-full transition-transform"
                    style={{
                      background: c.bg,
                      border: `2px solid ${selectedColor === c.id ? c.border : 'transparent'}`,
                      outline: selectedColor === c.id ? `2px solid ${c.border}40` : 'none',
                      outlineOffset: '1px',
                    }}
                  />
                ))}
              </div>
              <div className="flex gap-1.5 justify-end">
                <motion.button
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  onClick={() => { setNewNote(''); setIsAdding(false); }}
                  className="px-3 py-1.5 rounded-lg text-xs transition-colors"
                  style={{ background: 'rgba(255,255,255,0.08)', color: theme.textColor }}
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  onClick={handleAdd}
                  disabled={!newNote.trim()}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all disabled:opacity-40"
                  style={{
                    background: theme.accentColor,
                    color: '#fff',
                  }}
                >
                  Save Note
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notes list */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-3 py-3 space-y-2">
        <AnimatePresence>
          {notes.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-10 text-center"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3"
                style={{ background: 'rgba(255,255,255,0.05)' }}
              >
                <StickyNote size={20} style={{ opacity: 0.3, color: theme.textColor }} />
              </div>
              <p className="text-sm opacity-30" style={{ color: theme.textColor }}>
                No notes yet
              </p>
              <p className="text-xs opacity-20 mt-1" style={{ color: theme.textColor }}>
                Select a date range, then add a note
              </p>
            </motion.div>
          ) : (
            notes.map(note => (
              <NoteCard
                key={note.id}
                note={note}
                onDelete={() => onDeleteNote(note.id)}
                onUpdate={content => onUpdateNote(note.id, content)}
                onTogglePin={() => onTogglePin(note.id)}
              />
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default NotesPanel;
