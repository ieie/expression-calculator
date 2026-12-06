import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Calculator } from './Calculator';

afterEach(() => {
  cleanup();
});

describe('Calculator component', () => {
  it('renders semantic output with aria-live="polite", alert region, and button[type="button"] controls', () => {
    const { container } = render(<Calculator />);

    const output = container.querySelector('output');
    expect(output).not.toBeNull();
    expect(output?.getAttribute('aria-live')).toBe('polite');
    expect(output?.textContent).toBe('0');

    const alertRegion = screen.getByRole('alert');
    expect(alertRegion.textContent).toBe('');

    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBe(18);
    for (const button of buttons) {
      expect(button.getAttribute('type')).toBe('button');
    }
  });

  it('performs sequential calculation and operator replacement via pointer clicks', () => {
    const { container } = render(<Calculator />);
    const output = container.querySelector('output');

    fireEvent.click(screen.getByRole('button', { name: '5' }));
    fireEvent.click(screen.getByRole('button', { name: 'Add' }));
    expect(
      screen.getByRole('button', { name: 'Add' }).getAttribute('aria-pressed')
    ).toBe('true');

    fireEvent.click(screen.getByRole('button', { name: 'Subtract' }));
    expect(
      screen.getByRole('button', { name: 'Add' }).getAttribute('aria-pressed')
    ).toBe('false');
    expect(
      screen
        .getByRole('button', { name: 'Subtract' })
        .getAttribute('aria-pressed')
    ).toBe('true');

    fireEvent.click(screen.getByRole('button', { name: '3' }));
    fireEvent.click(screen.getByRole('button', { name: 'Equals' }));

    expect(output?.textContent).toBe('2');
  });

  it('announces division by zero in role="alert" and clears cleanly', () => {
    const { container } = render(<Calculator />);
    const output = container.querySelector('output');

    fireEvent.click(screen.getByRole('button', { name: '1' }));
    fireEvent.click(screen.getByRole('button', { name: '0' }));
    fireEvent.click(screen.getByRole('button', { name: 'Divide' }));
    fireEvent.click(screen.getByRole('button', { name: '0' }));
    fireEvent.click(screen.getByRole('button', { name: 'Equals' }));

    expect(output?.textContent).toBe('Error');
    expect(screen.getByRole('alert').textContent).toBe('Cannot divide by zero');

    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(output?.textContent).toBe('0');
    expect(screen.getByRole('alert').textContent).toBe('');
  });

  it('supports keyboard calculation flow (0-9, +, Enter) without trapping Tab focus', () => {
    const { container } = render(<Calculator />);
    const section = screen.getByRole('region', {
      name: 'Expression Calculator',
    });
    const output = container.querySelector('output');

    section.focus();
    for (const key of ['1', '2', '+', '8', 'Enter']) {
      fireEvent.keyDown(section, { key });
    }

    expect(output?.textContent).toBe('20');
    expect(output?.getAttribute('aria-live')).toBe('polite');

    const tabNotPrevented = fireEvent.keyDown(section, { key: 'Tab' });
    expect(tabNotPrevented).toBe(true);
  });

  it('provides full keyboard parity for decimals, operators (-, *, /), =, Backspace, Escape, and ignores modifiers', () => {
    const { container } = render(<Calculator />);
    const output = container.querySelector('output');
    const keypadButton = screen.getByRole('button', { name: '7' });

    keypadButton.focus();
    for (const key of ['1', '5', 'Backspace', '.', '5', '*', '2', '=']) {
      fireEvent.keyDown(keypadButton, { key });
    }
    expect(output?.textContent).toBe('3');

    for (const key of ['-', '1', '/', '4', '=']) {
      fireEvent.keyDown(keypadButton, { key });
    }
    expect(output?.textContent).toBe('0.5');

    // Ctrl/Meta shortcuts must not mutate calculator input
    fireEvent.keyDown(keypadButton, { key: '9', ctrlKey: true });
    fireEvent.keyDown(keypadButton, { key: '9', metaKey: true });
    expect(output?.textContent).toBe('0.5');

    fireEvent.keyDown(keypadButton, { key: 'Escape' });
    expect(output?.textContent).toBe('0');
  });
});

