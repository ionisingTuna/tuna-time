
import { useState, useEffect } from 'react';

interface TimeEntry {
  id: string;
  taskName: string;
  tags: string[];
  startTime: Date;
  endTime?: Date;
  duration: number;
}

export const useTimeEntries = () => {
  const [entries, setEntries] = useState<TimeEntry[]>([]);

  // Load entries from localStorage on mount
  useEffect(() => {
    const savedEntries = localStorage.getItem('timeEntries');
    if (savedEntries) {
      try {
        const parsed = JSON.parse(savedEntries);
        const entriesWithDates = parsed.map((entry: any) => ({
          ...entry,
          startTime: new Date(entry.startTime),
          endTime: entry.endTime ? new Date(entry.endTime) : undefined
        }));
        setEntries(entriesWithDates);
      } catch (error) {
        console.error('Error loading time entries from localStorage:', error);
      }
    }
  }, []);

  // Save entries to localStorage whenever entries change
  useEffect(() => {
    localStorage.setItem('timeEntries', JSON.stringify(entries));
  }, [entries]);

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
    addEntry,
    updateEntry,
    deleteEntry
  };
};
