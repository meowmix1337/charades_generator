import { useCallback } from 'react';
import { useGame } from '../context/GameContext';
import { getCategoryWords } from '../data/wordDatabase';
import { getAllUsedWords, getUsedWords, addWordToHistory } from '../utils/wordHistory';

export function useWordSelector() {
  const { state } = useGame();

  const selectRandomWord = useCallback((): string => {
    const { category, difficulty, themeId = 'classic' } = state.settings;
    const words = getCategoryWords(category, difficulty, themeId);

    // Get words used in current session AND from localStorage history
    // Holiday words appear both in their own category and in All, so their history spans categories
    const historyWords =
      themeId === 'classic' ? getUsedWords(category, difficulty) : getAllUsedWords();
    const sessionWords = state.usedWords;
    const allUsedWords = [...new Set([...historyWords, ...sessionWords])];

    const availableWords = words.filter(
      (word) => !allUsedWords.includes(word)
    );

    // Select a word
    let selectedWord: string;
    if (availableWords.length === 0) {
      // Everything was played recently: prefer words not seen this game, then anything but the
      // current word
      const unseenThisGame = words.filter((word) => !sessionWords.includes(word));
      const candidates =
        unseenThisGame.length > 0
          ? unseenThisGame
          : words.filter((word) => word !== sessionWords[sessionWords.length - 1]);
      const randomIndex = Math.floor(Math.random() * candidates.length);
      selectedWord = candidates[randomIndex];
    } else {
      const randomIndex = Math.floor(Math.random() * availableWords.length);
      selectedWord = availableWords[randomIndex];
    }

    // Add to persistent history
    addWordToHistory(selectedWord, category, difficulty);

    return selectedWord;
  }, [state.settings, state.usedWords]);

  return {
    selectRandomWord,
  };
}
