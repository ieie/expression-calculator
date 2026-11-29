# Proposal

## Why

The project is transitioning from a legacy Java/Gradle expression evaluator into a modern frontend web application built with TypeScript and React. To unlock subsequent implementation work (specifically the `expression-calculator` change) and ensure reproducible development environments, we must establish a modern frontend toolchain managed by `mise` and decommission obsolete Java and Gradle setup.

## What Changes

- **Tool Management (`mise`)**: Add `.mise.toml` to configure Node.js (LTS) and package manager tooling.
- **Frontend Stack Scaffolding**: Initialize `package.json` with React, TypeScript, Vite, and Vitest. Configure strict TypeScript (`tsconfig.json`, `tsconfig.node.json`).
- **Legacy Cleanup**: Remove obsolete Java and Gradle artifacts: `build.gradle`, `settings.gradle`, `gradlew`, `gradlew.bat`, `gradle/`, `.gradle/`, and `out/`. (Keep `src/main/java` temporarily as read-only logic reference until ported).
- **Core Scripts**: Set up standard developer commands (`dev`, `build`, `test`, `typecheck`).

## Capabilities

### New Capabilities
<!-- None: Pure tooling, environment setup, and obsolete build file cleanup (skip_specs: true) -->

### Modified Capabilities
<!-- None -->

## Impact

- **Build System**: Completely deprecates Gradle in favor of Vite and npm scripts.
- **Developer Workflow**: Developers use `mise` to automatically activate the required Node.js runtime and run build/test tasks.
- **Downstream Unlocks**: Fully unlocks implementation of the `expression-calculator` change.
