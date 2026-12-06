# Tasks

## 1. Project & Strict Type Scaffolding

- [x] 1.1 Verify prerequisite frontend environment from `setup-frontend-environment` (Vite, TypeScript `strict: true`, Vitest) is active. Verify `npm run build` and `npm test` execute cleanly.
- [x] 1.2 Define domain types (`OperatorSign`, `LeafNode`, `OperationNode`, `ExprNode`) and UI state machine types (`CalculatorUiState`, `CalculatorAction`) in TypeScript. Verify compilation with `npx tsc --noEmit`.

## 2. Expression Engine Implementation (TDD)

- [x] 2.1 Write unit tests for leaf evaluation, binary operators (`+`, `-`, `*`, `/`), nested expression trees, incomplete operand errors, and division-by-zero domain errors in `calculator-engine.test.ts`. Verify tests fail initially.
- [x] 2.2 Implement `evaluateExpr` with exhaustive `never` checks and immutable `ExpressionBuilder` (`empty`, `withLeaf`, `withOperator`, `clone`, `evaluate`) in `calculator-engine.ts`. Verify all engine unit tests pass.
- [x] 2.3 Refactor tree construction helpers and operand attachment logic to maintain strict immutability and SRP boundaries.

## 3. UI Controller & State Machine

- [x] 3.1 Write unit tests for `UiCalculatorController` covering multi-digit entry, decimal point constraints, backspace, trailing operator replacement, clear reset, and error recovery in `calculator-ui.test.ts`. Verify tests fail initially.
- [x] 3.2 Implement pure state machine (`idle | ready | error`) with exhaustive action dispatch and IEEE-754 precision formatting (`toPrecision(12)`) in `calculator-ui.ts`. Verify all controller tests pass.

## 4. Accessible UI & Responsive Layout

- [x] 4.1 Build accessible keypad and display components using semantic `<button type="button">` and `<output>` elements, equipped with `aria-live="polite"` and `role="alert"` regions. Verify component renders.
- [x] 4.2 Implement keyboard event listeners providing full parity with mouse/pointer controls (`0-9`, `.`, `+`, `-`, `*`, `/`, `Enter`, `=`, `Backspace`, `Escape`). Verify keyboard interaction tests pass.
- [x] 4.3 Style the calculator using modern CSS `@layer` cascade rules and `@container` queries for responsive layout across container widths without layout shifts.

## 5. Integration & Verification

- [x] 5.1 Run full test suite and type checker (`vitest run`, `tsc --noEmit`) to confirm all spec scenarios and edge cases pass with zero errors.
