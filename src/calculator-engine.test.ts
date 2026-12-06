import { describe, expect, it } from 'vitest';
import {
  ExpressionBuilder,
  attachOperand,
  attachOperator,
  cloneExpr,
  createLeaf,
  createOperation,
  evaluateExpr,
  type ExprNode,
} from './calculator-engine';

describe('evaluateExpr', () => {
  it('evaluates leaf nodes', () => {
    expect(evaluateExpr({ kind: 'leaf', value: 0 })).toBe(0);
    expect(evaluateExpr({ kind: 'leaf', value: 42 })).toBe(42);
    expect(evaluateExpr({ kind: 'leaf', value: -7.5 })).toBe(-7.5);
  });

  it('evaluates all binary operators (+, -, *, /)', () => {
    const add: ExprNode = {
      kind: 'operation',
      operator: '+',
      left: { kind: 'leaf', value: 3 },
      right: { kind: 'leaf', value: 4 },
    };
    const subtract: ExprNode = {
      kind: 'operation',
      operator: '-',
      left: { kind: 'leaf', value: 10 },
      right: { kind: 'leaf', value: 3 },
    };
    const multiply: ExprNode = {
      kind: 'operation',
      operator: '*',
      left: { kind: 'leaf', value: 6 },
      right: { kind: 'leaf', value: 7 },
    };
    const divide: ExprNode = {
      kind: 'operation',
      operator: '/',
      left: { kind: 'leaf', value: 20 },
      right: { kind: 'leaf', value: 4 },
    };

    expect(evaluateExpr(add)).toBe(7);
    expect(evaluateExpr(subtract)).toBe(7);
    expect(evaluateExpr(multiply)).toBe(42);
    expect(evaluateExpr(divide)).toBe(5);
  });

  it('evaluates nested expression trees recursively', () => {
    const nested: ExprNode = {
      kind: 'operation',
      operator: '*',
      left: {
        kind: 'operation',
        operator: '+',
        left: { kind: 'leaf', value: 2 },
        right: { kind: 'leaf', value: 3 },
      },
      right: {
        kind: 'operation',
        operator: '-',
        left: { kind: 'leaf', value: 10 },
        right: { kind: 'leaf', value: 4 },
      },
    };

    expect(evaluateExpr(nested)).toBe(30);
  });

  it('throws an error for incomplete operands (missing right child)', () => {
    const incompleteRoot: ExprNode = {
      kind: 'operation',
      operator: '+',
      left: { kind: 'leaf', value: 5 },
    };
    const incompleteNested: ExprNode = {
      kind: 'operation',
      operator: '*',
      left: {
        kind: 'operation',
        operator: '-',
        left: { kind: 'leaf', value: 8 },
      },
      right: { kind: 'leaf', value: 2 },
    };

    expect(() => evaluateExpr(incompleteRoot)).toThrow(/operand/i);
    expect(() => evaluateExpr(incompleteNested)).toThrow(/operand/i);
  });

  it('throws domain error when dividing by zero', () => {
    const directZero: ExprNode = {
      kind: 'operation',
      operator: '/',
      left: { kind: 'leaf', value: 10 },
      right: { kind: 'leaf', value: 0 },
    };
    const computedZero: ExprNode = {
      kind: 'operation',
      operator: '/',
      left: { kind: 'leaf', value: 10 },
      right: {
        kind: 'operation',
        operator: '-',
        left: { kind: 'leaf', value: 5 },
        right: { kind: 'leaf', value: 5 },
      },
    };

    expect(() => evaluateExpr(directZero)).toThrow('Cannot divide by zero');
    expect(() => evaluateExpr(computedZero)).toThrow('Cannot divide by zero');
  });
});

describe('ExpressionBuilder', () => {
  it('evaluates a single leaf and chained sequential operations', () => {
    expect(ExpressionBuilder.empty().withLeaf(9).evaluate()).toBe(9);

    const result = ExpressionBuilder.empty()
      .withLeaf(2)
      .withOperator('+')
      .withLeaf(3)
      .withOperator('*')
      .withLeaf(4)
      .evaluate();

    expect(result).toBe(20);
  });

  it('preserves immutability across builder transitions and clone()', () => {
    const base = ExpressionBuilder.empty().withLeaf(10);
    const pending = base.withOperator('-');
    const branchA = pending.withLeaf(3);
    const branchB = pending.withLeaf(4);
    const cloned = branchA.clone();

    expect(base.evaluate()).toBe(10);
    expect(branchA.evaluate()).toBe(7);
    expect(branchB.evaluate()).toBe(6);
    expect(cloned).not.toBe(branchA);
    expect(cloned.evaluate()).toBe(7);
    expect(cloned.withOperator('+').withLeaf(1).evaluate()).toBe(8);
    expect(branchA.evaluate()).toBe(7);
  });

  it('throws errors for empty evaluation, invalid attachment, incomplete operands, and division by zero', () => {
    expect(() => ExpressionBuilder.empty().evaluate()).toThrow();
    expect(() => ExpressionBuilder.empty().withOperator('+')).toThrow();
    expect(() => ExpressionBuilder.empty().withLeaf(1).withLeaf(2)).toThrow();
    expect(() =>
      ExpressionBuilder.empty().withLeaf(5).withOperator('+').evaluate()
    ).toThrow(/operand/i);
    expect(() =>
      ExpressionBuilder.empty()
        .withLeaf(10)
        .withOperator('/')
        .withLeaf(0)
        .evaluate()
    ).toThrow('Cannot divide by zero');
  });

  it('exposes frozen AST nodes and supports pure construction helpers', () => {
    const leaf = createLeaf(4);
    const op = createOperation('+', leaf, createLeaf(6));
    const attached = attachOperand(attachOperator(leaf, '*'), createLeaf(5));
    const cloned = cloneExpr(op);

    expect(Object.isFrozen(leaf)).toBe(true);
    expect(Object.isFrozen(op)).toBe(true);
    expect(Object.isFrozen(attached)).toBe(true);
    expect(Object.isFrozen(cloned)).toBe(true);
    expect(cloned).not.toBe(op);
    expect(evaluateExpr(attached)).toBe(20);
    expect(evaluateExpr(cloned)).toBe(10);

    const expr = ExpressionBuilder.empty()
      .withLeaf(8)
      .withOperator('-')
      .withLeaf(3)
      .toExpr();
    expect(expr).not.toBeNull();
    if (expr !== null) {
      expect(Object.isFrozen(expr)).toBe(true);
      expect(evaluateExpr(expr)).toBe(5);
    }

    expect(() => createLeaf(Number.NaN)).toThrow(/invalid numeric operand/i);
    expect(() => createLeaf(Number.POSITIVE_INFINITY)).toThrow(
      /invalid numeric operand/i
    );
  });
});

