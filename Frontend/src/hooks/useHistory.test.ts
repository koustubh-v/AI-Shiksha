import { describe, expect, it } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { useHistory } from './useHistory';

describe('useHistory', () => {
  it('supports undo, redo, and reset', () => {
    const { result } = renderHook(() => useHistory(0));
    expect(result.current.canUndo).toBe(false);

    act(() => result.current.setState(1));
    act(() => result.current.setState(2));
    expect(result.current.state).toBe(2);
    expect(result.current.canUndo).toBe(true);

    act(() => result.current.undo());
    expect(result.current.state).toBe(1);
    expect(result.current.canRedo).toBe(true);

    act(() => result.current.redo());
    expect(result.current.state).toBe(2);

    act(() => result.current.reset(10));
    expect(result.current.state).toBe(10);
    expect(result.current.canUndo).toBe(false);
    expect(result.current.canRedo).toBe(false);
  });

  it('ignores identical state updates', () => {
    const { result } = renderHook(() => useHistory({ a: 1 }));
    act(() => result.current.setState({ a: 1 }));
    expect(result.current.canUndo).toBe(false);
  });
});
