import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from '../../App';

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

  it('applies colors, selects the matching category, and persists the choice', () => {
    render(<App />);
    expect(screen.getByRole('combobox')).toHaveTextContent('Movies');

    pickTheme('December Holidays');

    expect(screen.getByRole('button', { name: 'December Holidays' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(screen.getByRole('combobox')).toHaveTextContent('December Holidays');
    expect(primaryColor()).toBe('#9BD7FF');
    expect(localStorage.setItem).toHaveBeenCalledWith('charades_game_theme', 'december');

    pickTheme('Classic');
    expect(screen.getByRole('combobox')).toHaveTextContent('Movies');
    expect(primaryColor()).toBe('#C6FF3D');
  });

  it('keeps a manually chosen category when returning to Classic', () => {
    render(<App />);
    pickTheme('Thanksgiving');
    pickCategory('Animals');
    pickTheme('Classic');
    expect(screen.getByRole('combobox')).toHaveTextContent('Animals');
  });

  it('restores the saved theme', () => {
    vi.mocked(localStorage.getItem).mockImplementation((key) =>
      key === 'charades_game_theme' ? 'thanksgiving' : null
    );
    render(<App />);
    expect(screen.getByRole('combobox')).toHaveTextContent('Thanksgiving');
    expect(primaryColor()).toBe('#F28C28');
  });
});
