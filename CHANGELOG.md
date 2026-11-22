# Changelog

## 2026-11-22

### Added

- **Gruvbox theme.** Pick Blueprint or Gruvbox in the extension's settings, and for Gruvbox a hard, medium or soft contrast. Gruvbox recolors all of Roam, in Light, Dark and Auto mode, with the [Gruvbox palette](https://github.com/morhetz/gruvbox) by Pavel Pertsev (MIT). Changes apply without reloading Roam.

### Changed

- **Roam's whole UI follows BlueprintJS, in Light, Dark and Auto mode.** Every part of Roam, not only its BlueprintJS components, now takes its colors from the BlueprintJS component that does the same job: menus, cards, dialogs, popovers, inputs, dividers, callouts, tags, buttons and muted text. This changes Light mode on purpose: Roam's own light colors no longer show through. It covers blocks and the editor, both sidebars, callouts, tables and embeds, search, Advanced Search and the command palette, Settings and extensions, dialogs, the PDF viewer, diagrams, video, code blocks, the desk, the agent chat, account and plan pages, help, onboarding and the desktop app's title bar on Windows.
  - Dark surfaces use BlueprintJS's own shades, one step lighter than before: menus, cards and popovers, dialogs, and default buttons.
  - Settings are light in Light mode. Roam drew parts of them dark in every mode.
  - Callout types that BlueprintJS has no intent for (cyan, gold, violet) keep Roam's colors. So do diagram colors and the colors you pick yourself.
  - The Google and Chrome logos keep their brand colors.
- **Agent chat text is as large as block text.** Messages, the composer, suggestions and history entries use Blueprint's standard size; labels, notes and buttons stay a step smaller, as in Roam.
- The composer's "Ask anything" placeholder is easier to see in Light mode.
- **Live AI follows BlueprintJS, in Light, Dark and Auto mode, and under Gruvbox.** Live AI's chat panel and messages, its tools, style and model menus, the context menu, the Ask Your Graph and scope dialogs, tool confirmations, MCP and model configuration, token usage, council, query and vector-search views take their colors from BlueprintJS's components, with its intents for highlights and states. Its dark colors now also apply in Auto mode on a dark system, where Live AI's own dark styles never did. Theme rules win over Live AI's stylesheet, which loads after the theme.

### Fixed

- BlueprintJS's intent tags (green, red, orange, blue) keep their colors in forced Light and Dark mode, as in Auto mode.
- Disabled switches look disabled in forced Light and Dark mode, as in Auto mode.
- Icons in an active blue menu item are white, as in BlueprintJS, instead of gray on blue.
- Live AI's recording bar on narrow screens is no longer white in dark mode.
- **Highlights are readable in dark mode.** `^^Highlights^^`, the desk's search matches and highlights in alias tooltips reach WCAG AA contrast in Dark mode and in Auto mode on a dark system. On a dark surface a highlight is a translucent gold with light text, the way BlueprintJS tints its intents in dark mode.
- Auto Tag Mode's Unlink Finder marks use BlueprintJS's callout colors (blue, green, orange, gray, red) and are readable in dark mode.
- The run details in SmartBlocks' Daily settings use Blueprint's muted text color, which the Gruvbox theme also recolors.
- The Zotero plugin's dialog is no longer white in dark mode.
- **The agent chat is readable in dark mode.** Picker menus, the send button, run cards, progress, notes, errors and the history panel reach WCAG AA contrast in Dark mode and in Auto mode on a dark system. The agent picker menu is no longer white in Auto mode.
- Forced Light shows the agent chat in the same colors as Auto mode.
- Dialogs that Roam colors through CSS variables, such as export and import, use their dark colors in Auto mode on a dark system.
- The selected result in Advanced Search is readable in Auto mode on a dark system.
- Roam's new agent settings are dark in Auto mode on a dark system.
- **No more light patches in dark mode.** Tables, embeds and their edit button, breadcrumbs, the right sidebar, autocomplete, entity and mention search, the cross-graph search, search filters, the PDF viewer, image zoom, diagrams, video timestamps, help, export, import and file-transfer dialogs, account and plan pages, and quick capture get dark colors in Dark mode and in Auto mode on a dark system.
- The Chrome callout, desktop download buttons, pricing buttons, the help's copy button, the active search filter, desk inputs and file-transfer code look the same in Auto and in the forced modes, styled like Blueprint's links, buttons, menu items and inputs.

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
