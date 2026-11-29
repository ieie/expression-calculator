# Spec Delta

## Purpose

Provides an immutable arithmetic expression-tree evaluator, interactive state machine controller, and keyboard/screen-reader accessible calculator interface.

## ADDED Requirements

### Requirement: Immutable Expression-Tree Evaluation & Division Guard
The engine SHALL evaluate `ExprNode` trees recursively using exhaustive discriminated-union narrowing and SHALL throw a descriptive domain error when dividing by zero.

#### Scenario: Dividing by zero transitions UI to error state
- **GIVEN** the user has entered `10`, pressed `/`, and entered `0`
- **WHEN** the user triggers `EQUALS` (`=` or `Enter`)
- **THEN** the calculator transitions to the `error` state with message `"Cannot divide by zero"`
- **AND** pressing any digit or `CLEAR` resets cleanly back to an `idle` or `ready` entry without crashing

### Requirement: Sequential Input & Operator Replacement
The UI controller SHALL accumulate multi-digit and decimal inputs into a single `leaf` operand and SHALL replace a trailing operator if a new operator is pressed before entering the next operand.

#### Scenario: Changing pending operator before right operand
- **GIVEN** the user has entered `5` and pressed `+`
- **WHEN** the user presses `-` and then enters `3` and triggers `EQUALS`
- **THEN** the expression evaluates `5 - 3` to `2` rather than throwing a missing-operand error

### Requirement: Keyboard & Screen-Reader Accessibility
Every calculator control SHALL be operable via both pointer and keyboard with a single action dispatcher, and result/error changes SHALL be announced via ARIA live regions.

#### Scenario: Keyboard-only calculation flow
- **GIVEN** focus is on the calculator container or keypad
- **WHEN** the user types `1`, `2`, `+`, `8`, `Enter`
- **THEN** the display updates to `20` and the `aria-live="polite"` output region reflects `20` without trapping keyboard focus
