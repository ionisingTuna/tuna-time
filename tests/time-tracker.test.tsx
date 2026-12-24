// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import TimeTracker from '../src/components/TimeTracker';

vi.mock('../src/hooks/use-toast', () => ({ useToast: () => ({ toast: vi.fn() }) }));

const button = (name: string) => screen.getByRole('button', { name });
const advance = (milliseconds: number) => act(() => vi.advanceTimersByTime(milliseconds));

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2026-01-05T12:00:00Z'));
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('TimeTracker', () => {
  it('does not start a timer for a whitespace-only task', () => {
    const save = vi.fn();
    render(<TimeTracker onSaveEntry={save} />);
    fireEvent.change(screen.getByPlaceholderText('What are you working on?'), { target: { value: '  ' } });
    fireEvent.click(button('Start'));
    advance(2000);
    expect(screen.queryByRole('button', { name: 'Stop' })).toBeNull();
    expect(screen.getByText('00:00:00')).toBeTruthy();
    expect(save).not.toHaveBeenCalled();
  });

  it('saves only active seconds and a trimmed, deduplicated tag', () => {
    const save = vi.fn();
    render(<TimeTracker onSaveEntry={save} />);
    const task = screen.getByPlaceholderText<HTMLInputElement>('What are you working on?');
    const tag = screen.getByPlaceholderText('Add a tag...');
    fireEvent.change(task, { target: { value: 'Read' } });
    fireEvent.change(tag, { target: { value: '  study  ' } });
    fireEvent.click(button('Add'));
    fireEvent.change(tag, { target: { value: 'study' } });
    fireEvent.click(button('Add'));

    fireEvent.click(button('Start'));
    advance(2000);
    fireEvent.click(button('Pause'));
    advance(5000);
    expect(screen.getByText('00:00:02')).toBeTruthy();
    fireEvent.click(button('Resume'));
    advance(1000);
    fireEvent.click(button('Stop'));

    expect(save).toHaveBeenCalledExactlyOnceWith({
      taskName: 'Read',
      tags: ['study'],
      startTime: new Date('2026-01-05T12:00:00Z'),
      endTime: new Date('2026-01-05T12:00:08Z'),
      duration: 3,
    });
    expect(screen.getByText('00:00:00')).toBeTruthy();
    expect(task.value).toBe('');
  });
});
