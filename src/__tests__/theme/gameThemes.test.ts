import { getContrastRatio } from '@mui/material/styles';
import { describe, it, expect } from 'vitest';
import { getCategories } from '../../data/wordDatabase';
import { GAME_THEMES, isGameThemeId } from '../../theme/gameThemes';
import { getTheme } from '../../theme/theme';

describe('gameThemes', () => {
  describe.each(Object.values(GAME_THEMES))('$id', (gameTheme) => {
    it('preselects a category it offers', () => {
      expect(getCategories(gameTheme.id)).toContain(gameTheme.defaultCategory);
    });

    it('keeps text on accents readable', () => {
      const { lime, yellow, gold, cobalt, magenta } = gameTheme.accents;
      [lime, yellow, gold].forEach((color) => {
        expect(getContrastRatio('#0A0A0B', color)).toBeGreaterThanOrEqual(4.5);
      });
      expect(getContrastRatio('#FAFAF5', cobalt)).toBeGreaterThanOrEqual(4.5);
      // Large or bold text only
      expect(getContrastRatio('#FAFAF5', magenta)).toBeGreaterThanOrEqual(3);
    });

    it('feeds its accents into the MUI palette', () => {
      expect(getTheme('dark', gameTheme.accents).palette.primary.main).toBe(gameTheme.accents.lime);
    });
  });

  it('rejects unknown ids', () => {
    expect(isGameThemeId('december')).toBe(true);
    expect(isGameThemeId('toString')).toBe(false);
    expect(isGameThemeId(null)).toBe(false);
  });
});
