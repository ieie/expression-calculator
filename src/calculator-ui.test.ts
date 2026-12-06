import { describe, expect, it } from 'vitest';
import {
  UiCalculatorController,
  type CalculatorAction,
  type Digit,
} from './calculator-ui';

function enterDigits(controller: UiCalculatorController, value: string): void {
  for (const ch of value) {
    if (ch === '.') {
      controller.dispatch({ type: 'DECIMAL' });
    } else {
      controller.dispatch({ type: 'DIGIT', digit: ch as Digit });
    }
  }
}

function dispatchAll(
  controller: UiCalculatorController,
  actions: readonly CalculatorAction[]
): void {
  for (const action of actions) {
    controller.dispatch(action);
  }
}

describe('UiCalculatorController', () => {
  it('starts in idle state with display "0"', () => {
    const controller = new UiCalculatorController();

    expect(controller.getState()).toEqual({
      status: 'idle',
      display: '0',
    });
  });

  it('accumulates multi-digit entries and normalizes leading zeros', () => {
    const controller = new UiCalculatorController();

    enterDigits(controller, '0042');
    const state = controller.getState();

    expect(state.status).toBe('ready');
    expect(state.display).toBe('42');

    controller.dispatch({ type: 'OPERATOR', operator: '+' });
    enterDigits(controller, '8');
    controller.dispatch({ type: 'EQUALS' });

    expect(controller.getState().status).toBe('ready');
    expect(controller.getState().display).toBe('50');
  });

  it('enforces decimal point constraints per operand', () => {
    const controller = new UiCalculatorController();

    controller.dispatch({ type: 'DECIMAL' });
    expect(controller.getState().display).toBe('0.');

    enterDigits(controller, '2.5.9');
    expect(controller.getState().display).toBe('0.259');

    controller.dispatch({ type: 'OPERATOR', operator: '+' });
    controller.dispatch({ type: 'DECIMAL' });
    expect(controller.getState().display).toBe('0.');

    enterDigits(controller, '7.4.1');
    expect(controller.getState().display).toBe('0.741');

    controller.dispatch({ type: 'EQUALS' });
    expect(controller.getState().display).toBe('1');
  });

  it('handles backspace across multi-digit input, single digits, and idle state', () => {
    const controller = new UiCalculatorController();

    controller.dispatch({ type: 'BACKSPACE' });
    expect(controller.getState()).toEqual({ status: 'idle', display: '0' });

    enterDigits(controller, '123');
    controller.dispatch({ type: 'BACKSPACE' });
    expect(controller.getState().display).toBe('12');

    controller.dispatch({ type: 'BACKSPACE' });
    expect(controller.getState().display).toBe('1');

    controller.dispatch({ type: 'BACKSPACE' });
    expect(controller.getState()).toEqual({ status: 'idle', display: '0' });
  });

  it('replaces trailing operator when another operator is pressed before right operand', () => {
    const controller = new UiCalculatorController();

    enterDigits(controller, '5');
    dispatchAll(controller, [
      { type: 'OPERATOR', operator: '+' },
      { type: 'OPERATOR', operator: '-' },
    ]);
    enterDigits(controller, '3');
    controller.dispatch({ type: 'EQUALS' });

    expect(controller.getState().status).toBe('ready');
    expect(controller.getState().display).toBe('2');
  });

  it('evaluates sequential operations and formats IEEE-754 precision cleanly', () => {
    const controller = new UiCalculatorController();

    enterDigits(controller, '0.1');
    controller.dispatch({ type: 'OPERATOR', operator: '+' });
    enterDigits(controller, '0.2');
    controller.dispatch({ type: 'EQUALS' });
    expect(controller.getState().display).toBe('0.3');

    // Chaining operator after evaluation uses evaluated result as left operand
    controller.dispatch({ type: 'OPERATOR', operator: '*' });
    enterDigits(controller, '10');
    controller.dispatch({ type: 'EQUALS' });
    expect(controller.getState().display).toBe('3');

    // Typing a digit after evaluation starts a fresh expression
    enterDigits(controller, '1');
    controller.dispatch({ type: 'OPERATOR', operator: '/' });
    enterDigits(controller, '3');
    controller.dispatch({ type: 'EQUALS' });
    expect(controller.getState().display).toBe('0.333333333333');
  });

  it('resets state cleanly on CLEAR', () => {
    const controller = new UiCalculatorController();

    enterDigits(controller, '98');
    controller.dispatch({ type: 'OPERATOR', operator: '*' });
    enterDigits(controller, '4');
    controller.dispatch({ type: 'CLEAR' });

    expect(controller.getState()).toEqual({
      status: 'idle',
      display: '0',
    });
  });

  it('transitions to error on division by zero and recovers cleanly on digit or CLEAR', () => {
    const controller = new UiCalculatorController();

    enterDigits(controller, '10');
    controller.dispatch({ type: 'OPERATOR', operator: '/' });
    enterDigits(controller, '0');
    controller.dispatch({ type: 'EQUALS' });

    expect(controller.getState()).toEqual({
      status: 'error',
      display: 'Error',
      message: 'Cannot divide by zero',
    });

    // Recovery via CLEAR
    controller.dispatch({ type: 'CLEAR' });
    expect(controller.getState()).toEqual({
      status: 'idle',
      display: '0',
    });

    // Trigger error again and recover via DIGIT
    enterDigits(controller, '5');
    controller.dispatch({ type: 'OPERATOR', operator: '/' });
    enterDigits(controller, '0');
    controller.dispatch({ type: 'EQUALS' });
    expect(controller.getState().status).toBe('error');

    controller.dispatch({ type: 'DIGIT', digit: '7' });
    const recovered = controller.getState();
    expect(recovered.status).toBe('ready');
    expect(recovered.display).toBe('7');
  });
});
