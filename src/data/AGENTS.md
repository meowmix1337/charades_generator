# Data Directory — AGENTS.md

## Purpose

This directory contains the static word database used by the charades game. It is the single source of truth for all playable words.

## Files

- **`wordDatabase.ts`** — Classic words, the per-theme lookup (`themeWords`), and the accessor functions.
- **`holidayWords.ts`** — Thanksgiving and December words.

Word sets use the `WordDatabase` type from `src/types/game.types.ts`.

## Word Database Structure

The database is organized as a nested object: **category → difficulty → string array**.

### Classic categories (6) — `wordDatabase.ts`

| Category | Line Range |
|----------|------------|
| Movies | 6–727 |
| Actions | 728–1205 |
| Animals | 1206–1542 |
| Objects | 1543–2155 |
| Famous People | 2156–2469 |
| Places | 2470–2641 |

### Holiday categories (6 per theme) — `holidayWords.ts`

| Theme | Category | Line Range |
|-------|----------|------------|
| thanksgiving | Movies | 4–49 |
| thanksgiving | Actions | 50–125 |
| thanksgiving | Food & Drink | 126–199 |
| thanksgiving | Characters | 200–274 |
| thanksgiving | Objects | 275–350 |
| thanksgiving | Traditions | 351–426 |
| december | Movies | 430–492 |
| december | Actions | 493–567 |
| december | Food & Drink | 568–643 |
| december | Characters | 644–719 |
| december | Objects | 720–796 |
| december | Traditions | 797–876 |

Holiday themes replace the classic categories and also offer `All`, computed from the theme's six categories. A word may appear only once within a holiday theme, so `All` has no duplicates.

### Difficulty Levels (3)

Each category contains three difficulty tiers: `easy`, `medium`, `hard`. Difficulty is subjective but follows this general guideline:

- **easy** — Universally well-known (e.g., "Frozen", "Cat", "New York")
- **medium** — Recognizable but may require some knowledge (e.g., "Yosemite National Park", "Marie Curie")
- **hard** — Niche or obscure (e.g., "Kjeragbolten", "Srinivasa Ramanujan", "Dilution Refrigerator")

### Total Word Count

~2,600 classic words and ~770 holiday words.

## Exported Functions

| Function | Signature | Returns |
|----------|-----------|---------|
| `getCategories` | `(themeId = 'classic') => string[]` | Category names for the theme; holiday themes start with `All` |
| `getCategoryWords` | `(category: string, difficulty: 'easy' \| 'medium' \| 'hard', themeId = 'classic') => string[]` | Words for that category/difficulty, or `[]` if not found |

## How to Add Words

1. Find the appropriate category and difficulty section in `wordDatabase.ts` (classic) or `holidayWords.ts` (holiday).
2. Add new words as strings to the array. Maintain alphabetical order where practical.
3. Ensure no duplicates within the same category/difficulty tier (classic) or the whole theme (holiday).
4. Use proper casing (title case for proper nouns, standard casing for common nouns).
5. Escape apostrophes with backslash (e.g., `'A Bug\'s Life'`).
6. Run `npm test` — the word database tests (`src/__tests__/utils/wordDatabase.test.ts`) validate structure and accessibility.

## How to Add a New Category

1. Add a new key to `wordDatabase` in `wordDatabase.ts` or to a theme's object in `holidayWords.ts`, with `easy`, `medium`, and `hard` arrays.
2. The `WordDatabase` type in `src/types/game.types.ts` uses an index signature (`[category: string]`), so no type changes are needed.
3. The new category will automatically appear in `getCategories()` and be available in the game setup UI.
4. Add its marker color to `CATEGORY_COLORS` in `src/components/GamePlay/ActiveRound.tsx`.

A new holiday theme needs its own `WordDatabase` in `holidayWords.ts` and an entry in `themeWords`.

## Consumers

- **`src/hooks/useWordSelector.ts`** — Calls `getCategoryWords` to select random words during gameplay.
- **`src/components/GameSetup/GameSetup.tsx`** — Calls `getCategories` to populate the category selector.
- **`src/__tests__/utils/wordDatabase.test.ts`** — Tests database structure and helper functions.
