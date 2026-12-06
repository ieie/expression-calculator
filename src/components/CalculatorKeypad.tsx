import type { OperatorSign } from '../calculator-engine';
import type { CalculatorAction, Digit } from '../calculator-ui';

export interface CalculatorKeypadProps {
  readonly onAction: (action: CalculatorAction) => void;
  readonly pendingOperator: OperatorSign | null;
}

interface KeyButtonConfig {
  readonly label: string;
  readonly ariaLabel: string;
  readonly action: CalculatorAction;
  readonly kind: 'utility' | 'operator' | 'digit' | 'equals';
  readonly operator?: OperatorSign;
  readonly wide?: boolean;
}

const KEY_BUTTONS: readonly KeyButtonConfig[] = [
  {
    label: 'C',
    ariaLabel: 'Clear',
    action: { type: 'CLEAR' },
    kind: 'utility',
  },
  {
    label: '⌫',
    ariaLabel: 'Backspace',
    action: { type: 'BACKSPACE' },
    kind: 'utility',
  },
  {
    label: '÷',
    ariaLabel: 'Divide',
    action: { type: 'OPERATOR', operator: '/' },
    kind: 'operator',
    operator: '/',
  },
  {
    label: '×',
    ariaLabel: 'Multiply',
    action: { type: 'OPERATOR', operator: '*' },
    kind: 'operator',
    operator: '*',
  },
  ...(['7', '8', '9'] as readonly Digit[]).map((digit) => ({
    label: digit,
    ariaLabel: digit,
    action: { type: 'DIGIT', digit } as const,
    kind: 'digit' as const,
  })),
  {
    label: '−',
    ariaLabel: 'Subtract',
    action: { type: 'OPERATOR', operator: '-' },
    kind: 'operator',
    operator: '-',
  },
  ...(['4', '5', '6'] as readonly Digit[]).map((digit) => ({
    label: digit,
    ariaLabel: digit,
    action: { type: 'DIGIT', digit } as const,
    kind: 'digit' as const,
  })),
  {
    label: '+',
    ariaLabel: 'Add',
    action: { type: 'OPERATOR', operator: '+' },
    kind: 'operator',
    operator: '+',
  },
  ...(['1', '2', '3'] as readonly Digit[]).map((digit) => ({
    label: digit,
    ariaLabel: digit,
    action: { type: 'DIGIT', digit } as const,
    kind: 'digit' as const,
  })),
  {
    label: '=',
    ariaLabel: 'Equals',
    action: { type: 'EQUALS' },
    kind: 'equals',
  },
  {
    label: '0',
    ariaLabel: '0',
    action: { type: 'DIGIT', digit: '0' },
    kind: 'digit',
    wide: true,
  },
  {
    label: '.',
    ariaLabel: 'Decimal point',
    action: { type: 'DECIMAL' },
    kind: 'digit',
  },
];

export function CalculatorKeypad({
  onAction,
  pendingOperator,
}: CalculatorKeypadProps) {
  return (
    <div
      className="calculator-keypad"
      role="group"
      aria-label="Calculator keypad"
    >
      {KEY_BUTTONS.map((btn) => {
        const isActiveOperator =
          btn.operator !== undefined && pendingOperator === btn.operator;
        return (
          <button
            key={btn.ariaLabel}
            type="button"
            className={`calculator-key calculator-key--${btn.kind}${
              btn.wide ? ' calculator-key--wide' : ''
            }`}
            aria-label={btn.ariaLabel}
            aria-pressed={btn.operator !== undefined ? isActiveOperator : undefined}
            onClick={() => onAction(btn.action)}
          >
            {btn.label}
          </button>
        );
      })}
    </div>
  );
}
