import type { ExprNode } from '../calculator-engine';
import type { CalculatorUiState } from '../calculator-ui';

export interface CalculatorDisplayProps {
  readonly state: CalculatorUiState;
}

function formatExpr(node: ExprNode): string {
  if (node.kind === 'leaf') {
    return String(node.value);
  }
  const left = formatExpr(node.left);
  if (node.right === undefined) {
    return `${left} ${node.operator}`;
  }
  return `${left} ${node.operator} ${formatExpr(node.right)}`;
}

function formatExpressionPreview(state: CalculatorUiState): string {
  if (state.status !== 'ready') {
    return '';
  }
  if (state.expression === null) {
    return '';
  }
  const exprText = formatExpr(state.expression);
  if (state.pendingOperator !== null) {
    return `${exprText} ${state.pendingOperator}`;
  }
  if (state.evaluated) {
    return `${exprText} =`;
  }
  return exprText;
}

export function CalculatorDisplay({ state }: CalculatorDisplayProps) {
  const preview = formatExpressionPreview(state);
  const errorMessage = state.status === 'error' ? state.message : '';

  return (
    <div className="calculator-display">
      <div className="calculator-expression" aria-hidden="true">
        {preview || '\u00A0'}
      </div>
      <output
        className="calculator-output"
        aria-live="polite"
        aria-atomic="true"
        aria-label="Calculator result"
      >
        {state.display}
      </output>
      <div
        className="calculator-alert"
        role="alert"
        data-active={state.status === 'error' ? 'true' : 'false'}
      >
        {errorMessage}
      </div>
    </div>
  );
}
