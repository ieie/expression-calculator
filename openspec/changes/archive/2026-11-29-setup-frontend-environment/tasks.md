# Tasks

## 1. Tool Manager Setup (mise)

- [x] 1.1 Create project `.mise.toml` specifying `node = "lts"`. Verify runtime version with `mise exec -- node --version`.
- [x] 1.2 Configure `.mise.toml` tasks or environment settings for developer workflows.

## 2. Frontend Stack Scaffolding

- [x] 2.1 Initialize `package.json` with Vite, React, React DOM, TypeScript, and Vitest dependencies. Verify `npm install` completes successfully.
- [x] 2.2 Configure strict TypeScript (`tsconfig.json` and `tsconfig.node.json`) with `strict: true` and `noUncheckedIndexedAccess: true`. Verify `npm run typecheck` executes.
- [x] 2.3 Configure `vite.config.ts` with React plugin and Vitest integration. Verify `npm test` executes.
- [x] 2.4 Create `index.html` and minimal application mount in `src/main.tsx`. Verify `npm run build` generates `dist/` bundle.

## 3. Legacy Java Decommissioning

- [x] 3.1 Delete obsolete Gradle build files and wrappers: `build.gradle`, `settings.gradle`, `gradlew`, `gradlew.bat`, `gradle/`, `.gradle/`, and `build/`. Verify root is free of Gradle artifacts.
- [x] 3.2 Update `.gitignore` to include frontend build paths (`node_modules/`, `dist/`, `.vite/`) and clean up redundant Java ignores.
- [x] 3.3 Update `AGENTS.md` to document the active frontend toolchain and the removal of Gradle.

## 4. Verification & Downstream Handoff

- [x] 4.1 Run `mise run test` and `mise run build` to confirm the entire environment works seamlessly end-to-end.
- [x] 4.2 Confirm that the environment is ready to unblock implementation of the `expression-calculator` OpenSpec change.
