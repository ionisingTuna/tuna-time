// @vitest-environment jsdom
import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { useTimeEntries } from '../src/hooks/useTimeEntries';

const sample = {
  taskName: 'Read',
  tags: ['study'],
  startTime: new Date('2026-01-05T12:00:00Z'),
  endTime: new Date('2026-01-05T12:02:00Z'),
  duration: 120,
};

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe('useTimeEntries', () => {
  it.each(['{broken', JSON.stringify([{ ...sample, id: 'entry-1', startTime: 'invalid' }])])(
    'preserves a malformed log on mount and after a new entry', (raw) => {
      localStorage.setItem('timeEntries', raw);
      const { result } = renderHook(useTimeEntries);
      expect(result.current.storageMessage).toMatch(/left untouched/);
      expect(localStorage.getItem('timeEntries')).toBe(raw);
      act(() => result.current.addEntry(sample));
      expect(result.current.entries).toHaveLength(1);
      expect(localStorage.getItem('timeEntries')).toBe(raw);
    }
  );

  it('does not create an empty storage record merely by opening the app', () => {
    renderHook(useTimeEntries);
    expect(localStorage.getItem('timeEntries')).toBeNull();
  });
  it('restores saved entries and revives the dates after remounting', () => {
    const first = renderHook(useTimeEntries);
    act(() => first.result.current.addEntry(sample));
    const saved = first.result.current.entries[0];
    expect(saved).toEqual({ ...sample, id: expect.any(String) });
    first.unmount();

    const second = renderHook(useTimeEntries);
    expect(second.result.current.entries).toEqual([saved]);
  });

  it('persists edits and deletions across reloads', () => {
    localStorage.setItem('timeEntries', JSON.stringify([{ ...sample, id: 'entry-1' }]));
    const first = renderHook(useTimeEntries);
    act(() => first.result.current.updateEntry('entry-1', { taskName: 'Write' }));
    first.unmount();

    const second = renderHook(useTimeEntries);
    expect(second.result.current.entries).toEqual([{ ...sample, id: 'entry-1', taskName: 'Write' }]);
    act(() => second.result.current.deleteEntry('entry-1'));
    second.unmount();

    const third = renderHook(useTimeEntries);
    expect(third.result.current.entries).toEqual([]);
  });
});
