import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from '../../App';
import { getCategories } from '../../data/wordDatabase';

const pickTheme = (name: string) => fireEvent.click(screen.getByRole('button', { name }));
const primaryColor = () => document.documentElement.style.getPropertyValue('--lime');

const pickCategory = (name: string) => {
  fireEvent.mouseDown(screen.getByRole('combobox'));
  fireEvent.click(within(screen.getByRole('listbox')).getByText(name));
};

describe('Theme picker', () => {
  beforeEach(() => {
    window.matchMedia = vi.fn().mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });
  });

  afterEach(() => {
    vi.mocked(localStorage.getItem).mockReset();
  });

  it('applies colors, selects the default category, and persists the choice', () => {
    render(<App />);
    expect(screen.getByRole('combobox')).toHaveTextContent('Movies');

    pickTheme('December Holidays');

    expect(screen.getByRole('button', { name: 'December Holidays' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(screen.getByRole('combobox')).toHaveTextContent('All');
    expect(primaryColor()).toBe('#9BD7FF');
    expect(localStorage.setItem).toHaveBeenCalledWith('charades_game_theme', 'december');

    pickTheme('Classic');
    expect(screen.getByRole('combobox')).toHaveTextContent('Movies');
    expect(primaryColor()).toBe('#C6FF3D');
  });

  it('lists only the active theme\'s categories', () => {
    const listed = () => {
      fireEvent.mouseDown(screen.getByRole('combobox'));
      const names = screen.getAllByRole('option').map((option) => option.textContent);
      fireEvent.click(screen.getByRole('option', { selected: true }));
      return names;
    };
    render(<App />);
    expect(listed()).toContain('Animals');
    pickTheme('Thanksgiving');
    expect(listed()).toEqual(getCategories('thanksgiving'));
    pickCategory('Traditions');
    pickTheme('Classic');
    expect(screen.getByRole('combobox')).toHaveTextContent('Movies');
    expect(listed()).toEqual(getCategories());
  });

  it('starts a game with the theme and category chosen', () => {
    render(<App />);
    pickTheme('December Holidays');
    pickCategory('Food & Drink');
    fireEvent.click(screen.getByRole('button', { name: 'Start Game' }));
    const saved = vi
      .mocked(localStorage.setItem)
      .mock.calls.filter(([key]) => key === 'charades_game_state')
      .pop();
    expect(JSON.parse(saved![1]).settings).toMatchObject({
      themeId: 'december',
      category: 'Food & Drink',
    });
  });

  it('restores the saved theme', () => {
    vi.mocked(localStorage.getItem).mockImplementation((key) =>
      key === 'charades_game_theme' ? 'thanksgiving' : null
    );
    render(<App />);
    expect(screen.getByRole('combobox')).toHaveTextContent('All');
    expect(primaryColor()).toBe('#F28C28');
  });
});
