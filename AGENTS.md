# Basic Calculator

A modern frontend calculator application built with **TypeScript**, **React**, and **Vite**, transitioning from an initial Java-based Abstract Syntax Tree (AST) prototype.

## Active Tech Stack (Frontend)

- **Tool Manager**: [mise](https://mise.jdx.dev/) (`.mise.toml`) pinning Node.js LTS
- **Language**: TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`)
- **UI Framework**: React 19
- **Build / Tooling**: Vite
- **Testing**: Vitest (`happy-dom`)
- **Spec / Change Management**: OpenSpec (`openspec/`)

## Project Structure

```text
├── .agents/                  # Project-scoped agent configuration and skills
├── .mise.toml                # mise tool manager and workflow task config
├── .gitignore                # Git ignore rules for node_modules, dist, etc.
├── AGENTS.md                 # Agent instructions and architectural guide
├── index.html                # Vite HTML entry point
├── package.json              # Frontend scripts and dependencies
├── tsconfig.json             # Strict TypeScript compiler options
├── vite.config.ts            # Vite bundler and Vitest configuration
├── openspec/                 # OpenSpec specifications and changes
│   ├── config.yaml           # OpenSpec project config
│   ├── specs/                # Current capability specifications
│   └── changes/              # Active and proposed changes
└── src/
    ├── App.tsx               # Root application component
    ├── App.test.ts           # Smoke and regression tests
    ├── main.tsx              # DOM mounting entry point
    └── main/java/calculator/ # Legacy Java AST reference code (to be ported to TS)
        ├── Calculator.java
        ├── Node.java
        ├── Leaf.java
        └── Operation.java
```

---

## Developer Commands

Using `mise` (recommended):
```bash
# Install dependencies
mise exec -- npm install

# Run development server
mise run dev

# Run unit tests
mise run test

# Type-check TypeScript
mise run typecheck

# Production build
mise run build
```

Or using standard `npm`:
```bash
npm run dev
npm test
npm run typecheck
npm run build
```

---

## Architecture & Design Direction

1. **AST Expression Evaluation**:
   - The core binary tree evaluation concept (`Node`, `Leaf`, `Operation`) is being ported to TypeScript.
   - Maintain the AST-based evaluation model for handling arithmetic operations (`+`, `-`, `*`, `/`) with operator precedence and domain error handling (e.g., division by zero).

2. **Frontend UI & State**:
   - Interactive calculator interface composed of reusable React components (Keypad, Display, History).
   - Reactive state handling for expression inputs, AST tree building, and real-time evaluation.

---

## Agent Guidelines & Conventions

- **Tool Management**: Always use `mise` or ensure commands run in the pinned Node.js environment.
- **Agent Artifacts & Scoping**: Project-scoped agent-related configuration, workflows, and skills are located under `.agents/`.
- **Frontend First**: Implement all new features using TypeScript and React.
- **AST Logic Porting**: When converting calculator logic from Java to TypeScript, maintain type safety, clean separation of concerns, and exhaustive handling of operations with discriminated unions.
- **Spec-Driven Development**: Use OpenSpec (`openspec new change <name>` or `/openspec-propose`) to plan and execute milestones.
- **Testing**: Write unit and component tests using Vitest and React Testing Library.
