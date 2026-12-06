import {
  attachOperand,
  attachOperator,
  createLeaf,
  evaluateExpr,
  type ExprNode,
  type OperatorSign,
} from './calculator-engine';

export type Digit = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';

export type CalculatorUiState =
  | {
      readonly status: 'idle';
      readonly display: string;
    }
  | {
      readonly status: 'ready';
      readonly display: string;
      readonly expression: ExprNode | null;
      readonly inputBuffer: string;
      readonly pendingOperator: OperatorSign | null;
      readonly evaluated: boolean;
    }
  | {
      readonly status: 'error';
      readonly display: string;
      readonly message: string;
    };

export type CalculatorAction =
  | { readonly type: 'DIGIT'; readonly digit: Digit }
  | { readonly type: 'DECIMAL' }
  | { readonly type: 'OPERATOR'; readonly operator: OperatorSign }
  | { readonly type: 'BACKSPACE' }
  | { readonly type: 'EQUALS' }
  | { readonly type: 'CLEAR' };

export const INITIAL_CALCULATOR_STATE: CalculatorUiState = {
  status: 'idle',
  display: '0',
};

function assertNever(value: never): never {
  throw new Error(`Unexpected value: ${JSON.stringify(value)}`);
}

export function formatCalculatorNumber(value: number): string {
  if (!Number.isFinite(value)) {
    throw new Error('Result is not finite');
  }
  if (Object.is(value, -0) || value === 0) {
    return '0';
  }
  return Number(value.toPrecision(12)).toString();
}

function parseInputBuffer(buffer: string): number {
  const parsed = Number(buffer);
  if (!Number.isFinite(parsed)) {
    throw new Error(`Invalid numeric input: "${buffer}"`);
  }
  return parsed;
}

function createFreshReadyState(inputBuffer: string): CalculatorUiState {
  return {
    status: 'ready',
    display: inputBuffer,
    expression: null,
    inputBuffer,
    pendingOperator: null,
    evaluated: false,
  };
}

function toErrorState(err: unknown): CalculatorUiState {
  const message =
    err instanceof Error ? err.message : 'Unexpected calculation error';
  return {
    status: 'error',
    display: 'Error',
    message,
  };
}

function handleDigit(state: CalculatorUiState, digit: Digit): CalculatorUiState {
  switch (state.status) {
    case 'idle':
    case 'error':
      return createFreshReadyState(digit);
    case 'ready': {
      if (state.evaluated && state.pendingOperator === null) {
        return createFreshReadyState(digit);
      }
      const nextBuffer =
        state.inputBuffer === '' || state.inputBuffer === '0'
          ? digit
          : state.inputBuffer + digit;
      return {
        ...state,
        display: nextBuffer,
        inputBuffer: nextBuffer,
        evaluated: false,
      };
    }
    default:
      return assertNever(state);
  }
}

function handleDecimal(state: CalculatorUiState): CalculatorUiState {
  switch (state.status) {
    case 'idle':
    case 'error':
      return createFreshReadyState('0.');
    case 'ready': {
      if (state.evaluated && state.pendingOperator === null) {
        return createFreshReadyState('0.');
      }
      if (state.inputBuffer === '') {
        return {
          ...state,
          display: '0.',
          inputBuffer: '0.',
          evaluated: false,
        };
      }
      if (state.inputBuffer.includes('.')) {
        return state;
      }
      const nextBuffer = `${state.inputBuffer}.`;
      return {
        ...state,
        display: nextBuffer,
        inputBuffer: nextBuffer,
        evaluated: false,
      };
    }
    default:
      return assertNever(state);
  }
}

function handleBackspace(state: CalculatorUiState): CalculatorUiState {
  switch (state.status) {
    case 'idle':
    case 'error':
      return state;
    case 'ready': {
      if (state.evaluated || state.inputBuffer === '') {
        return state;
      }
      if (state.inputBuffer.length <= 1) {
        if (state.expression === null && state.pendingOperator === null) {
          return INITIAL_CALCULATOR_STATE;
        }
        return {
          ...state,
          display: '0',
          inputBuffer: '',
        };
      }
      const nextBuffer = state.inputBuffer.slice(0, -1);
      return {
        ...state,
        display: nextBuffer,
        inputBuffer: nextBuffer,
      };
    }
    default:
      return assertNever(state);
  }
}

function handleOperator(
  state: CalculatorUiState,
  operator: OperatorSign
): CalculatorUiState {
  switch (state.status) {
    case 'error':
      return state;
    case 'idle':
      return {
        status: 'ready',
        display: '0',
        expression: createLeaf(0),
        inputBuffer: '',
        pendingOperator: operator,
        evaluated: false,
      };
    case 'ready': {
      if (state.inputBuffer === '') {
        const expression = state.expression ?? createLeaf(0);
        return {
          ...state,
          expression,
          pendingOperator: operator,
          evaluated: false,
        };
      }
      try {
        const operand = createLeaf(parseInputBuffer(state.inputBuffer));
        const nextExpr =
          state.expression !== null && state.pendingOperator !== null
            ? attachOperand(
                attachOperator(state.expression, state.pendingOperator),
                operand
              )
            : operand;
        const subtotal = evaluateExpr(nextExpr);
        return {
          status: 'ready',
          display: formatCalculatorNumber(subtotal),
          expression: nextExpr,
          inputBuffer: '',
          pendingOperator: operator,
          evaluated: false,
        };
      } catch (err) {
        return toErrorState(err);
      }
    }
    default:
      return assertNever(state);
  }
}

function handleEquals(state: CalculatorUiState): CalculatorUiState {
  switch (state.status) {
    case 'idle':
    case 'error':
      return state;
    case 'ready': {
      if (state.pendingOperator === null) {
        if (state.inputBuffer === '') {
          return { ...state, evaluated: true };
        }
        const leaf = createLeaf(parseInputBuffer(state.inputBuffer));
        return {
          status: 'ready',
          display: formatCalculatorNumber(leaf.value),
          expression: leaf,
          inputBuffer: '',
          pendingOperator: null,
          evaluated: true,
        };
      }
      if (state.inputBuffer === '') {
        return state;
      }
      try {
        const base = state.expression ?? createLeaf(0);
        const right = createLeaf(parseInputBuffer(state.inputBuffer));
        const fullExpr = attachOperand(
          attachOperator(base, state.pendingOperator),
          right
        );
        const result = evaluateExpr(fullExpr);
        return {
          status: 'ready',
          display: formatCalculatorNumber(result),
          expression: fullExpr,
          inputBuffer: '',
          pendingOperator: null,
          evaluated: true,
        };
      } catch (err) {
        return toErrorState(err);
      }
    }
    default:
      return assertNever(state);
  }
}

export function reduceCalculatorState(
  state: CalculatorUiState,
  action: CalculatorAction
): CalculatorUiState {
  switch (action.type) {
    case 'DIGIT':
      return handleDigit(state, action.digit);
    case 'DECIMAL':
      return handleDecimal(state);
    case 'OPERATOR':
      return handleOperator(state, action.operator);
    case 'BACKSPACE':
      return handleBackspace(state);
    case 'EQUALS':
      return handleEquals(state);
    case 'CLEAR':
      return INITIAL_CALCULATOR_STATE;
    default:
      return assertNever(action);
  }
}

export class UiCalculatorController {
  private state: CalculatorUiState;

  constructor(initialState: CalculatorUiState = INITIAL_CALCULATOR_STATE) {
    this.state = initialState;
  }

  getState(): CalculatorUiState {
    return this.state;
  }

  dispatch(action: CalculatorAction): CalculatorUiState {
    this.state = reduceCalculatorState(this.state, action);
    return this.state;
  }
}

const DIGIT_KEYS = new Set<string>([
  '0',
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
]);

export function mapKeyToCalculatorAction(key: string): CalculatorAction | null {
  if (DIGIT_KEYS.has(key)) {
    return { type: 'DIGIT', digit: key as Digit };
  }
  switch (key) {
    case '.':
      return { type: 'DECIMAL' };
    case '+':
    case '-':
    case '*':
    case '/':
      return { type: 'OPERATOR', operator: key };
    case 'Enter':
    case '=':
      return { type: 'EQUALS' };
    case 'Backspace':
      return { type: 'BACKSPACE' };
    case 'Escape':
      return { type: 'CLEAR' };
    default:
      return null;
  }
}

