# Proposal

## Why

Porting the Java expression-tree and fluent-builder implementation into strict TypeScript provides an end-to-end foundation for modern frontend engineering. It establishes type-safe discriminated unions, exhaustive checks, immutable state transitions, keyboard/screen-reader accessible UI controls, and behavior-driven testing.

## What Changes

- **Expression-Tree Engine (`calculator-engine.ts`)**: Immutable `ExprNode` discriminated union (`leaf | operation`), fluent `ExpressionBuilder`, and recursive `evaluateExpr` with domain error handling for division by zero and incomplete operands.
- **UI State Machine (`calculator-ui.ts`)**: Pure reducer/controller modeling UI states as a discriminated union (`idle | ready | error`) handling multi-digit entry, decimals, operator replacement, backspace, clear, and evaluation.
- **Accessible Calculator UI**: Semantic keypad and display component supporting full pointer and keyboard parity, `aria-live` result announcements, `role="alert"` error banners, and modern CSS `@layer` / `@container` responsive styling.
- **Out of Scope**: Scientific functions (`sin`, `cos`, `log`), arbitrary-precision `BigInt` financial scaling, expression history persistence, and parenthesized sub-expressions (deferred to follow-up changes).

## Capabilities

### New Capabilities
- `expression-calculator`: Core expression-tree evaluation, interactive UI state machine, and keyboard/screen-reader accessible frontend calculator interface.

### Modified Capabilities
<!-- None: This is a greenfield frontend capability being introduced -->

## Impact

- **New Frontend Files**: Adds `calculator-engine.ts`, `calculator-ui.ts`, responsive semantic UI components, stylesheets, and Vitest test suites on top of the Vite + React + TypeScript scaffold from `setup-frontend-environment`.
- **Legacy Java Code**: Original Java/Groovy prototype files were removed in commit `5d1c0ac` (preserved in Git history); requirements and design are self-contained in this change's specs and design artifacts.
- **Dependencies**: Uses the existing Vite, React 19, Vitest (`happy-dom`), and TypeScript toolchain; may add React Testing Library if needed for component interaction tests.
