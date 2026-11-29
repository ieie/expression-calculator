# Design

## Context

The repository currently contains legacy Java 17 / Gradle wrapper files (`build.gradle`, `gradle/`, `gradlew`, etc.) and a Spock test setup. To support the planned React and TypeScript application, we need to transition the project tooling to a modern web development stack managed by `mise`.

## Goals / Non-Goals

**Goals:**
- Manage Node.js runtime and development tools cleanly with `mise` via a project-level `.mise.toml`.
- Configure a fast, modern frontend build toolchain using Vite, React, and TypeScript.
- Set up Vitest for lightweight, fast unit testing that shares the Vite configuration.
- Completely remove obsolete Gradle files, wrappers, and caches (`build.gradle`, `settings.gradle`, `gradle/`, `gradlew*`, `.gradle/`, `out/`).
- Provide npm scripts for `dev`, `build`, `test`, and `typecheck`.

**Non-Goals:**
- Implementing the expression-tree calculation logic or calculator UI components (delegated to the downstream `expression-calculator` change).
- Deleting the Java reference files in `src/main/java/calculator/` until the TypeScript port is verified.

## Decisions

### 1. `mise` as the Single Source of Tooling Truth
- **Decision**: Define runtime dependencies in `.mise.toml`:
  ```toml
  [tools]
  node = "lts"
  ```
- **Rationale**: `mise` ensures consistent, reproducible environments across developer machines and CI without polluting global system paths.
- **Alternatives Considered**: Manual nvm/asdf (rejected: `mise` is faster, polyglot, and required by project directives).

### 2. Vite + React + TypeScript
- **Decision**: Initialize the frontend stack with Vite, React, and strict TypeScript (`tsconfig.json` with `strict: true` and `noUncheckedIndexedAccess: true`).
- **Rationale**: Vite provides near-instant local server startup, optimized Rollup bundling, and native TypeScript support.
- **Alternatives Considered**: Next.js (rejected: excessive complexity for a client-side calculator SPA).

### 3. Vitest for Testing
- **Decision**: Use Vitest as the unit test runner.
- **Rationale**: Replaces Groovy/Spock for frontend tests; directly shares `vite.config.ts` resolution and plugins with zero config duplication.

### 4. Removal of Obsolete Gradle Setup
- **Decision**: Remove all Gradle build scripts, wrapper executables, and caches (`build.gradle`, `settings.gradle`, `gradle/`, `gradlew`, `gradlew.bat`, `.gradle/`).
- **Rationale**: Prevents IDEs (such as JetBrains IDEA or VS Code) from treating the project as a Gradle project and removes confusion about the source of truth.

## Risks / Trade-offs

- **[Risk] Developer Environment without `mise`**: A developer might not have `mise` installed locally.
  - *Mitigation*: The project remains a standard npm/Vite package, so developers can still run standard `npm install` and `npm run dev` if Node is already in their PATH, while `.mise.toml` serves as the official version contract.
- **[Risk] Loss of Java Implementation Reference**:
  - *Mitigation*: Keep `src/main/java/calculator/` intact during this environment setup change so developers can inspect the original algorithm while implementing `expression-calculator`.
