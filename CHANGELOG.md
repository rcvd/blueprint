# Changelog

## 2026-11-11

### Fixed

- **Auto mode on a dark system now matches Dark mode.** The search menu, slash menu, autocomplete, command palette and Blueprint controls such as buttons, inputs, switches, date pickers and dialogs no longer keep light colors.
- Text snippets and breadcrumbs in search results are readable in Auto mode.
- Forced Light on a dark system no longer shows a dark-mode focused bullet.
- The chosen appearance is applied even when the top bar is not there yet.
- Unloading the extension no longer leaves Roam stuck in a forced Dark or Light mode.
- The Pomodoro timer and the globe icon are readable in dark mode.

### Changed

- Faster style recalculation: about 20% on a large page, measured on Roam's Change Log.
- The theme now uses the CSS `light-dark()` function. It needs Chromium 123+ (the Roam desktop app, Chrome, Edge), Safari 17.5+ or Firefox 120+.
