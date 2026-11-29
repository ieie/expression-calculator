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

- **New Frontend Files**: Introduces Vite + TypeScript scaffold, `calculator-engine.ts`, `calculator-ui.ts`, responsive semantic UI components, and Vitest test suites.
- **Legacy Java Code**: Existing Java classes in `src/main/java/calculator` remain intact as reference architecture during the frontend porting phase.
- **Dependencies**: Adds Vite, Vitest, TypeScript, and testing utilities.
