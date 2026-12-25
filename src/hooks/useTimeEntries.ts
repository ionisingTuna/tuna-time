
import { useState, useEffect, useRef } from 'react';

interface TimeEntry {
  id: string;
  taskName: string;
  tags: string[];
  startTime: Date;
  endTime?: Date;
  duration: number;
}

const entriesKey = 'timeEntries';

type InitialLog = { entries: TimeEntry[]; readable: boolean };

function parseEntry(value: unknown): TimeEntry {
  if (!value || typeof value !== 'object') throw new Error('Invalid time entry');
  const { id, taskName, tags, startTime, endTime, duration } = value as Record<string, unknown>;
  if (typeof id !== 'string' || typeof taskName !== 'string' ||
      !Array.isArray(tags) || !tags.every(tag => typeof tag === 'string') ||
      typeof startTime !== 'string' ||
      (endTime !== undefined && typeof endTime !== 'string') ||
      typeof duration !== 'number' || !Number.isFinite(duration) || duration < 0) {
    throw new Error('Invalid time entry');
  }
  const start = new Date(startTime);
  const end = typeof endTime === 'string' ? new Date(endTime) : undefined;
  if (Number.isNaN(start.getTime()) || (end && Number.isNaN(end.getTime()))) {
    throw new Error('Invalid time entry date');
  }
  return { id, taskName, tags, startTime: start, endTime: end, duration };
}

function loadEntries(): InitialLog {
  try {
    const raw = localStorage.getItem(entriesKey);
    if (raw === null) return { entries: [], readable: true };
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error('Invalid time log');
    return { entries: parsed.map(parseEntry), readable: true };
  } catch {
    return { entries: [], readable: false };
  }
}

export const useTimeEntries = () => {
  const [initial] = useState(loadEntries);
  const [entries, setEntries] = useState(initial.entries);
  const [saveFailed, setSaveFailed] = useState(false);
  const savedEntries = useRef(initial.entries);

  useEffect(() => {
    // Never write on mount or replace data we couldn't read.
    if (!initial.readable || entries === savedEntries.current) return;
    try {
      localStorage.setItem(entriesKey, JSON.stringify(entries));
      savedEntries.current = entries;
      setSaveFailed(false);
    } catch {
      setSaveFailed(true);
    }
  }, [entries, initial.readable]);

  const storageMessage = !initial.readable
    ? 'Your saved time log could not be opened. The original was left untouched. New entries are temporary until you reload.'
    : saveFailed
      ? 'Changes are only in this tab. Browser storage could not save them.'
      : null;

  const addEntry = (entry: Omit<TimeEntry, 'id'>) => {
    const newEntry: TimeEntry = {
      ...entry,
      id: Date.now().toString()
    };
    setEntries(prev => [newEntry, ...prev]);
  };

  const updateEntry = (id: string, updates: Partial<TimeEntry>) => {
    setEntries(prev => 
      prev.map(entry => 
        entry.id === id ? { ...entry, ...updates } : entry
      )
    );
  };

  const deleteEntry = (id: string) => {
    setEntries(prev => prev.filter(entry => entry.id !== id));
  };

  return {
    entries,
    storageMessage,
    addEntry,
    updateEntry,
    deleteEntry
  };
};
