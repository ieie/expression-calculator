import { useReducer, type KeyboardEvent } from 'react';
import {
  INITIAL_CALCULATOR_STATE,
  mapKeyToCalculatorAction,
  reduceCalculatorState,
} from '../calculator-ui';
import { CalculatorDisplay } from './CalculatorDisplay';
import { CalculatorKeypad } from './CalculatorKeypad';

export function Calculator() {
  const [state, dispatch] = useReducer(
    reduceCalculatorState,
    INITIAL_CALCULATOR_STATE
  );

  const pendingOperator =
    state.status === 'ready' ? state.pendingOperator : null;

  function handleKeyDown(event: KeyboardEvent<HTMLElement>): void {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }
    const action = mapKeyToCalculatorAction(event.key);
    if (action === null) {
      return;
    }
    event.preventDefault();
    dispatch(action);
  }

  return (
    <section
      className="calculator"
      aria-label="Expression Calculator"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <CalculatorDisplay state={state} />
      <CalculatorKeypad
        onAction={dispatch}
        pendingOperator={pendingOperator}
      />
    </section>
  );
}
