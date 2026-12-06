export type OperatorSign = '+' | '-' | '*' | '/';

export interface LeafNode {
  readonly kind: 'leaf';
  readonly value: number;
}

export interface OperationNode {
  readonly kind: 'operation';
  readonly operator: OperatorSign;
  readonly left: ExprNode;
  readonly right?: ExprNode;
}

export type ExprNode = LeafNode | OperationNode;

function assertNever(value: never): never {
  throw new Error(`Unexpected value: ${JSON.stringify(value)}`);
}

function isPendingOperation(node: ExprNode | null): node is OperationNode {
  return node !== null && node.kind === 'operation' && node.right === undefined;
}

export function createLeaf(value: number): LeafNode {
  if (!Number.isFinite(value)) {
    throw new Error(`Invalid numeric operand: ${String(value)}`);
  }
  return Object.freeze({ kind: 'leaf', value });
}

export function createOperation(
  operator: OperatorSign,
  left: ExprNode,
  right?: ExprNode
): OperationNode {
  const node: OperationNode =
    right === undefined
      ? { kind: 'operation', operator, left }
      : { kind: 'operation', operator, left, right };
  return Object.freeze(node);
}

export function attachOperand(
  root: ExprNode | null,
  operand: ExprNode
): ExprNode {
  if (root === null) {
    return operand;
  }
  if (isPendingOperation(root)) {
    return createOperation(root.operator, root.left, operand);
  }
  throw new Error('Cannot attach leaf: expected an operator first');
}

export function attachOperator(
  root: ExprNode | null,
  operator: OperatorSign
): OperationNode {
  if (root === null) {
    throw new Error('Cannot apply operator to an empty expression');
  }
  if (isPendingOperation(root)) {
    throw new Error('Cannot apply operator: missing right operand');
  }
  return createOperation(operator, root);
}

export function cloneExpr(node: ExprNode): ExprNode {
  switch (node.kind) {
    case 'leaf':
      return createLeaf(node.value);
    case 'operation':
      return createOperation(
        node.operator,
        cloneExpr(node.left),
        node.right === undefined ? undefined : cloneExpr(node.right)
      );
    default:
      return assertNever(node);
  }
}

function applyOperator(
  operator: OperatorSign,
  left: number,
  right: number
): number {
  switch (operator) {
    case '+':
      return left + right;
    case '-':
      return left - right;
    case '*':
      return left * right;
    case '/':
      if (right === 0) {
        throw new Error('Cannot divide by zero');
      }
      return left / right;
    default:
      return assertNever(operator);
  }
}

export function evaluateExpr(node: ExprNode): number {
  switch (node.kind) {
    case 'leaf':
      return node.value;
    case 'operation': {
      if (node.right === undefined) {
        throw new Error(
          `Incomplete operation "${node.operator}": missing right operand`
        );
      }
      const leftValue = evaluateExpr(node.left);
      const rightValue = evaluateExpr(node.right);
      return applyOperator(node.operator, leftValue, rightValue);
    }
    default:
      return assertNever(node);
  }
}

export class ExpressionBuilder {
  private readonly root: ExprNode | null;

  private constructor(root: ExprNode | null) {
    this.root = root;
  }

  static empty(): ExpressionBuilder {
    return new ExpressionBuilder(null);
  }

  static fromNode(node: ExprNode | null): ExpressionBuilder {
    return new ExpressionBuilder(node === null ? null : cloneExpr(node));
  }

  withLeaf(value: number): ExpressionBuilder {
    return new ExpressionBuilder(attachOperand(this.root, createLeaf(value)));
  }

  withOperator(operator: OperatorSign): ExpressionBuilder {
    return new ExpressionBuilder(attachOperator(this.root, operator));
  }

  clone(): ExpressionBuilder {
    return ExpressionBuilder.fromNode(this.root);
  }

  toExpr(): ExprNode | null {
    return this.root === null ? null : cloneExpr(this.root);
  }

  evaluate(): number {
    if (this.root === null) {
      throw new Error('Cannot evaluate an empty expression');
    }
    return evaluateExpr(this.root);
  }
}
