import { ReactNode } from 'react';
import { afterEach, describe, it, expect, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { GameProvider } from '../../context/GameContext';
import { getCategoryWords } from '../../data/wordDatabase';
import { useWordSelector } from '../../hooks/useWordSelector';

const movies = getCategoryWords('Movies', 'easy', 'thanksgiving');

const selectWith = (usedWords: string[], history: string[], category = 'Movies') => {
  const state = {
    status: 'playing',
    settings: { themeId: 'thanksgiving', category, difficulty: 'easy', timerDuration: 60 },
    usedWords,
  };
  const entries = history.map((word) => ({
    word,
    category: 'Movies',
    difficulty: 'easy',
    timestamp: Date.now(),
  }));
  vi.mocked(localStorage.getItem).mockImplementation((key) =>
    JSON.stringify(key === 'charades_game_state' ? state : { entries, lastCleanup: Date.now() })
  );
  const wrapper = ({ children }: { children: ReactNode }) => <GameProvider>{children}</GameProvider>;
  return renderHook(() => useWordSelector(), { wrapper }).result.current.selectRandomWord();
};

describe('useWordSelector', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.mocked(localStorage.getItem).mockReset();
  });

  it('draws from the theme stored in the game settings', () => {
    expect(movies).toContain(selectWith([], []));
  });

  it('skips words played under another category of the theme', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    expect(getCategoryWords('All', 'easy', 'thanksgiving')[0]).toBe(movies[0]);
    expect(selectWith([], movies, 'All')).not.toBe(movies[0]);
    expect(movies).not.toContain(selectWith([], movies, 'All'));
  });

  it('prefers words unseen this game once history is exhausted', () => {
    expect(selectWith(movies.slice(1), movies)).toBe(movies[0]);
  });

  it('does not repeat the current word when every word has been seen', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    expect(selectWith([...movies.slice(1), movies[0]], movies)).toBe(movies[1]);
  });
});
