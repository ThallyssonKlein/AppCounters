# AppCounters

A simple, fast counter app for Android, iOS and smartwatches. Create named counters for anything you want to keep track of (glasses of water, cups of coffee, laps, reps) and reset them whenever you need.

## Features

- Create as many named counters as you need
- Increment and decrement with a tap (values never go below 0)
- Rename and delete counters from the Configure screen
- Reset a single counter or all of them at once, with a confirmation dialog
- Counters are saved on the device and survive app restarts
- Friendly error banner if loading or saving fails
- Adaptive UI: phones get a list layout, and watch-sized screens (< 300dp) get a paged layout with swipe navigation

## Screenshots

### Phone

| Empty home | Configure counters | Counters with values | After "Reset all" |
| --- | --- | --- | --- |
| ![Empty home](Screenshots/1.png) | ![Configure counters](Screenshots/2.png) | ![Counters with values](Screenshots/3.png) | ![After reset all](Screenshots/4.png) |

### Watch

Screens narrower than 300dp automatically switch to a watch-friendly UI.

| Empty home | Empty settings | Counter (water) | Water at 3 |
| --- | --- | --- | --- |
| ![Empty home](Screenshots/watch/01-home-empty.png) | ![Empty settings](Screenshots/watch/02-settings-empty.png) | ![Counter water](Screenshots/watch/03-home-counter-water.png) | ![Water at 3](Screenshots/watch/04-home-water-3.png) |

| Counter (coffee) | Actions page | Reset all dialog | Settings with counters |
| --- | --- | --- | --- |
| ![Counter coffee](Screenshots/watch/05-home-counter-coffee.png) | ![Actions page](Screenshots/watch/06-home-actions.png) | ![Reset all dialog](Screenshots/watch/07-dialog-reset-all.png) | ![Settings with counters](Screenshots/watch/08-settings-with-counters.png) |

| Settings scrolled | Delete dialog | Rename |
| --- | --- | --- |
| ![Settings scrolled](Screenshots/watch/09-settings-scrolled.png) | ![Delete dialog](Screenshots/watch/10-dialog-delete.png) | ![Rename](Screenshots/watch/11-settings-rename.png) |

## Tech stack

React Native 0.86 · React 19 · TypeScript · React Navigation (native stack) · AsyncStorage · Jest + React Native Testing Library

## Getting started

### Prerequisites

- Node.js >= 22.11
- Android Studio / Android SDK (`ANDROID_HOME=$HOME/Android/Sdk`), or Xcode for iOS

### Install and run

```bash
npm install
npm start            # Metro bundler
npm run android      # in another terminal
npm run ios
```

### Release APK

```bash
cd android && ./gradlew assembleRelease
```

## Development

```bash
npm run lint
npx tsc --noEmit
npm test
```

Test coverage must stay at or above 80% for everything under `src/`.

## Project structure

```
src/
  components/   presentational UI (phone and watch variants)
  screens/      Home and Settings (phone and watch)
  hooks/        state, persistence and form logic
  context/      CountersContext
  navigation/   root navigator, routes and param types
  services/     logger and native dialogs
  theme/        design tokens
  types/        shared data types
  utils/        parsing and paging helpers
```

## Architecture notes

- **Phone vs watch:** `useIsWatch` treats any window narrower than 300dp as a watch. `RootNavigator` swaps each route's component for its watch variant, and the status bar is hidden on watches.
- **State and persistence:** `CountersContext` exposes the counter actions through `useCounters()`. `usePersistedCounters` stores counters in AsyncStorage (`@app_counters/counters`) and validates stored text with `parseStoredCounters`. Load and save failures show up in an `ErrorBanner`.
- **Path aliases:** imports use aliases such as `@components` and `@hooks`, configured in `tsconfig.json`, `babel.config.js` and `jest.config.js`. Keep all three in sync.

## License

Released under the [MIT License](LICENSE).
