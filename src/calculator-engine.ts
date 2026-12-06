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
