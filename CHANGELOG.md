# Changelog

All notable changes to this project will be documented in this file.

## [0.1.2] - 2026-12-31

### Fixed

- Resolved `npm audit` advisories GHSA-8862-65x6-997w / CVE-2026-162250 and GHSA-25qv-j4h4-x525 / CVE-2026-162251 (ws denial of service, high) in test tooling; does not affect the shipped bundle

### Technical

- Updated transitive `ws` 8.23.2 -> 8.23.4

## [0.1.1] - 2026-12-30

### Fixed

- Resolved `npm audit` advisory GHSA-p9q2-3w37-w9wr / CVE-2026-162207 (minimatch denial of service, moderate) in lint tooling; does not affect the shipped bundle

### Technical

- Updated transitive `minimatch` 11.0.13 -> 11.0.31, with `brace-expansion` 5.1.4 -> 5.1.6 and `@isaacs/nonrecursive-glob-match` 1.1.0 -> 1.1.14

## [0.1.0] - 2026-12-22

### Added

- Theme picker on the setup screen: Classic, Thanksgiving, and December Holidays. A theme changes the accent colors on every screen and replaces the category list. The choice is saved across sessions
- Themed categories for both holiday themes: Movies, Actions, Food & Drink, Characters, Objects, Traditions, and an `All` mix. December covers Christmas, Hanukkah, Kwanzaa, Las Posadas, Saint Lucia Day, winter solstice, New Year's Eve, and others

### Fixed

- Dark mode: text on colored surfaces (word card, countdown, difficulty toggle, warning timer, active and winning score rows, Get Ready callout) no longer inverts with the page background
- Once every word in a category has been played in the last 7 days, words no longer repeat within a game until all of them have come up

### Technical

- `src/theme/gameThemes.ts` defines each theme's label, default category, and accents; `src/data/holidayWords.ts` holds the holiday words; `ThemeContext` exposes `gameTheme` and `setGameTheme`

## [0.0.11] - 2026-12-22

### Fixed

- Resolved `npm audit` advisory GHSA-wp8c-jm64-5g84 / CVE-2026-133245 (parse5 denial of service, high) in test tooling; does not affect the shipped bundle

### Technical

- Added an npm override forcing `parse5` ^8.1.1 (7.3.0 -> 8.1.1) under `jsdom` 25; `entities` follows 6.0.1 -> 9.0.0

## [0.0.10] - 2026-12-16

### Fixed

- Resolved `npm audit` advisory GHSA-rfgr-cjwv-66j6 / CVE-2026-137201 (semver ReDoS in range parsing, moderate) in dev/build tooling; does not affect the shipped bundle

### Technical

- Refreshed transitive lockfile entry: semver 7.7.3 -> 7.8.6

## [0.0.9] - 2026-12-15

### Technical

- Upgraded build tooling: `vite` ^6.4.6 -> ^8.0.16 (resolves 8.4.4) and `@vitejs/plugin-react` ^4.3.4 -> ^6.0.2 (resolves 6.3.1); no config changes needed
- CI test matrix now runs Node 20.x and 22.x (Vite 8 requires Node ^20.19.0 || >=22.12.0; Node 18 is end-of-life)

## [0.0.8] - 2026-12-13

### Fixed

- Resolved all 37 `npm audit` advisories (1 critical, 21 high, 13 moderate, 2 low) in dev/build tooling; none affect the shipped bundle

### Technical

- Bumped devDependencies: `vite` ^6.4.6, `vitest` / `@vitest/coverage-v8` / `@vitest/ui` ^4.1.12, `typescript-eslint` / `@typescript-eslint/eslint-plugin` / `@typescript-eslint/parser` ^8.75.0
- Refreshed transitive lockfile entries: cross-spawn 7.1.2, brace-expansion 1.1.22 / 5.1.4, browserslist 4.29.6, js-yaml 4.3.3, postcss 8.5.35, source-map-js 1.3.0, ws 8.23.2, nanoid 3.3.20, minimatch 11.0.13, @babel/core 7.29.19, @humanfs/node 0.16.8, ajv 6.15.0, baseline-browser-mapping 2.11.44

## [0.0.7] - 2026-05-09

### Changed

- Full visual redesign with sharp-edge, high-voltage brand system
  - New palette: Electric Lime, Cobalt, Hot Magenta, Voltage Yellow, Trophy Gold over Stage Black / warm Paper surfaces
  - Typography: Archivo Black for display, Space Grotesk for UI, JetBrains Mono for timer and numerics (Google Fonts)
  - Border radius set to 0 across the app; structural 2px borders replace soft elevation
  - Hard offset block shadows on buttons and cards (4px → 6px lift on hover, collapse on press)
  - Reskinned all screens: GameSetup (logo lockup, segmented difficulty toggle, sharp sliders), Countdown (Cobalt → Lime flip), ActiveRound (timer card with progress bar, Cobalt word card, lime/magenta dual CTAs), RoundEnd (shake animation, yellow Get Ready callout), GameSummary (gold trophy block, conic burst rays, falling confetti)
- Replaced `@mui/icons-material` icons with `lucide-react` (2px stroke) across the app
- Reset button is now a circular floating control with hover-to-magenta state
- Theme toggle preserved; voltage palette is mode-agnostic with surfaces flipping between Stage Black and Paper

### Added

- `lucide-react` dependency for sharp 2px-stroke iconography
- `Logo` component with lime square mask mark and Archivo Black wordmark
- New keyframes: `cg-pop-in`, `cg-warn-flash`, `cg-trophy-pop`, `cg-title-shake`, `cg-confetti-drop`, `cg-burst-rays`

## [0.0.6] - 2026-02-21

### Added

- 28 new words to Actions category across all difficulty levels (easy: +17, medium: +9, hard: +2)

## [0.0.5] - 2026-02-21

### Added

- `AGENTS.md` at project root with project overview, architecture, commit convention, and release checklist
- `src/data/AGENTS.md` with word database structure, line ranges, and contribution guidelines

### Changed

- Removed 34 extinct animals from the Animals hard difficulty word list

## [0.0.4] - 2025-12-27

### Added

- localStorage word history tracking - words are now remembered across game sessions
  - Automatically tracks used words for each category and difficulty combination
  - 7-day retention period with automatic cleanup every 24 hours
  - Prevents word repeats for better gameplay experience
  - Clear Word History button in GameSetup screen with confirmation dialog
- Massively expanded word database for Actions, Animals, and Famous People categories
  - Actions: +150 words total (50 per difficulty level)
  - Animals: +150 words total (50 per difficulty level)
  - Famous People: +150 words total (50 per difficulty level)
- Comprehensive test suite for word history utility with 20 passing tests

### Changed

- Word selection now checks both session and localStorage history to avoid repeats
- Improved word database quality by removing numbered sequels and confusing variations

### Fixed

- Removed duplicate words across all categories and difficulty levels

## [0.0.3] - 2025-12-27

### Added

- Dark mode support with light/dark theme toggle
  - Toggle button in footer (moon/sun icon) next to version display
  - Automatic system preference detection with manual override
  - User preference persisted in localStorage
  - All components updated to use theme-aware colors
- Button sound effects - distinct audio feedback for Skip (descending tone sweep) and Correct (bright bell with harmonics) buttons to help players confirm their actions
- Enhanced "START!" beep - final countdown beep is now louder and uses ascending tones (800Hz → 1000Hz) to clearly signal round beginning

### Changed

- Round end alarm now plays a bell sound with harmonics instead of simple beeps for a more pleasant notification
- Manual "End Round" button now also plays bell sound for consistency
- Reduced brightness of word card, team highlights, countdown screens, and round warning in dark mode for better readability and reduced eye strain

## [0.0.2] - 2025-12-26

### Added

- Countdown beep sounds - audio alert plays for each countdown number (3-2-1-Start) to ensure players are aware the round is starting
- In-app changelog viewer accessible via "What's New" link in footer

## [0.0.1] - 2025-12-26

### Added

- Initial release of Charades Generator
- Game setup for 1-4 teams with customizable settings
- 6 categories: Movies, Actions, Animals, Objects, Famous People, Places
- 3 difficulty levels: Easy, Medium, Hard
- 1,307 unique words with no repeats during gameplay
- Countdown timer with visual progress bar and alarm
- Skip and Correct buttons for gameplay
- Pause/Resume and End Round functionality
- Manual round progression with clear team indicators
- Game summary with winner announcement and statistics
- Reset Game button to restart anytime
- Version display showing build information
- localStorage to save game state across page refreshes
- Responsive design for desktop, tablet, and mobile
- Comprehensive test suite with 28 passing tests

### Technical

- React 18 + TypeScript
- Material-UI component library
- Vite build tool
- GitHub Actions CI/CD
- ESLint v9 for code quality
