# Design

## Context

The original Java prototype (`Calculator.java`, `Node.java`, `Leaf.java`, `Operation.java`, removed from the working tree in `5d1c0ac`) implemented a mutable, object-oriented AST with late runtime exceptions. This design adapts that AST evaluation concept into an immutable, type-safe TypeScript architecture and builds an accessible, reactive frontend interface on top of it.

## Goals / Non-Goals

**Goals:**
- Provide an immutable expression tree representation (`ExprNode`) evaluated via pure recursive traversal.
- Separate calculation logic (`calculator-engine.ts`) and state management (`calculator-ui.ts`) from DOM/UI rendering for high testability.
- Provide a zero-dependency deterministic state machine (`CalculatorUiState`: `idle | ready | error`) using exhaustive TypeScript narrowing.
- Deliver an accessible semantic UI with full pointer/keyboard parity, responsive styling (`@layer`, `@container`), and ARIA live regions.

**Non-Goals:**
- Arbitrary precision or scientific functions (trigonometry, logarithms, exponentiation).
- Full parenthesis nesting or operator precedence rebalancing (left-to-right evaluation used in base scope; precedence deferred to follow-up).
- Persistent calculation history storage across browser reloads.

## Decisions

### 1. Discriminated Union for AST Nodes over Class Inheritance
- **Decision**: Model `ExprNode` as a discriminated union: `type ExprNode = LeafNode | OperationNode`.
- **Rationale**: Enables compile-time exhaustive checking via TypeScript's `never` type in `evaluateExpr`, making impossible tree states unrepresentable without mutable setter methods.
- **Alternatives Considered**: Object-oriented class hierarchy matching Java (rejected: leads to mutable state and less functional purity in TS/React environments).

### 2. Separation of Engine, UI State Machine, and Presentation
- **Decision**: Separate concerns into three clean modules:
  - `calculator-engine.ts`: Domain logic for tree evaluation, nodes, and operators.
  - `calculator-ui.ts`: Pure reducer/controller managing draft input buffers, operator replacement, and state transitions.
  - Presentation components: Semantic HTML5 buttons and outputs styled with modern CSS.
- **Rationale**: Allows comprehensive headless unit testing in Vitest without jsdom or browser mocks.

### 3. Modern CSS Architecture (`@layer` and `@container`)
- **Decision**: Use standard CSS `@layer` (tokens, base, layout, components) and `@container` queries for responsive keypad adaptation.
- **Rationale**: Eliminates bloated third-party CSS dependencies and keeps the component embeddable at arbitrary container widths.

## Risks / Trade-offs

- **[Risk] IEEE-754 Floating-Point Artifacts** (`0.1 + 0.2 = 0.30000000000000004`)
  - *Mitigation*: Format numerical output using `toPrecision(12)` and strip trailing zeros in the display helper before UI presentation.
- **[Risk] Left-to-Right Evaluation Expectation vs. Operator Precedence**
  - *Mitigation*: Document sequential evaluation semantics clearly in the spec and UI display label; architecture allows inserting precedence rotation later (Story 5) without changing `evaluateExpr`.
