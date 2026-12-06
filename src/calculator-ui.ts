import type { ExprNode, OperatorSign } from './calculator-engine';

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
