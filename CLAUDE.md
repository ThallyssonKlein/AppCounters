# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

AppCounters: a React Native 0.86 (TypeScript, React 19) app for creating and resetting named counters. Targets Android/iOS phones and also smartwatches (Wear OS-style small screens). Node >= 22.11 required.

## Commands

- `npm start` — Metro bundler
- `npm run android` / `npm run ios` — build and run on a device/emulator (needs Metro running)
- `npm run lint` — ESLint (`@react-native/eslint-config`)
- `npx tsc --noEmit` — type-check (no npm script for it)
- `npm test` — Jest (preset `@react-native/jest-preset`); single test: `npx jest __tests__/App.test.tsx -t "empty state"`
- Release APK: `cd android && ./gradlew assembleRelease`
- Android SDK env vars are in `android-env-vars.txt` (`ANDROID_HOME=$HOME/Android/Sdk`); source/export them before building from a shell.

## Architecture

- `index.js` registers `App` (named export of root `App.tsx`). `App` wraps everything in `ErrorBoundary`, `SafeAreaProvider`, `CountersProvider` and `NavigationContainer`, then renders `src/navigation/RootNavigator.tsx` (native-stack with `Home` and `Settings`; route names live in `ROUTES`, param types in `src/navigation/types.ts`).
- **Path aliases** (configured in `tsconfig.json`, `babel.config.js` and `jest.config.js` — keep all three in sync): `@app`, `@components`, `@context`, `@hooks`, `@navigation`, `@screens`, `@services`, `@theme`, `@utils`, `@app-types` (`src/types`) and `@test-utils` (`test-utils/`). Never use `../` across folders.
- **Watch vs phone UI**: `src/hooks/useIsWatch.ts` treats any window narrower than 300dp as a watch. `RootNavigator` swaps each route's component (`HomeScreen`/`SettingsScreen` vs `WatchHomeScreen`/`WatchSettingsScreen`), `App` hides the status bar on watches. Counter UI changes usually need both the phone and the watch variants; shared behavior lives in hooks (`useAddCounterForm`, `useCounterRename`, `useWatchInset`, `useScrollPageIndex`).
- **State**: `src/context/CountersContext.tsx` exposes `useCounters()` with the counter actions. Persistence lives in `src/hooks/usePersistedCounters.ts` (AsyncStorage key `@app_counters/counters`, stored text validated by `src/utils/parseStoredCounters.ts`); load/save failures surface as `errorMessage`, shown through `ErrorBanner`. Counter values are clamped at 0 on decrement; ids are `Date.now()` strings. Data types are `Readonly` and live in `src/types`.
- **Structure**: screens compose hooks and small components from `src/components` (one exported component per file, named like the file); styles come from design tokens in `src/theme/theme.ts`; native dialogs go through `src/services/confirmDialog.ts`; logging goes through `src/services/logger.ts` (never `console.*`, always `[Name]` prefixed).
- **Tests**: `__tests__/` mirrors `src/`; React Native Testing Library (async `render`/`renderHook`), mocks declared inside each `it`, shared builders in `test-utils/builders.ts`. Coverage must stay >= 80% for everything under `src/`.
- UI strings are in English; the project rules are skills in `.claude/skills/rule-*`, loaded by their description. After editing any source or test file, always apply the `rule-verify-after-edit` skill before finishing.
