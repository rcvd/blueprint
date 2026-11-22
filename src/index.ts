/**
 * Blueprint — Roam Research theme extension entry point.
 *
 * The compiled themes (`themes/blueprint.css` and `themes/gruvbox.css`, produced by
 * `npx gulp css`) are bundled as strings by webpack; the selected one is injected as
 * a `<style>` element (see components/theme.ts).
 *
 * Exports `{ onload, onunload }` as a default module (Roam Depot convention).
 */
import { createToggle, destroyToggle } from "./components/dm-toggle";
import { applyStoredTheme, createThemeSettings, removeTheme } from "./components/theme";
import {
  SETTING_APPEARANCE,
  APPEARANCE_AUTO,
  SETTING_THEME,
  THEME_BLUEPRINT,
  SETTING_GRUVBOX_CONTRAST,
  CONTRAST_MEDIUM,
} from "./constants";
import type { ExtensionAPI, OnloadArgs } from "./types";

/**
 * Reads a Roam setting, setting a default value if it doesn't exist.
 * Returns the stored or default value.
 */
function setSettingDefault(
  extensionAPI: ExtensionAPI,
  settingId: string,
  settingDefault: string,
): string {
  const storedSetting = extensionAPI.settings.get(settingId);
  if (null == storedSetting)
    extensionAPI.settings.set(settingId, settingDefault);
  return storedSetting ?? settingDefault;
}

/**
 * Roam Depot onload hook.
 * Initialises the settings, injects the selected theme, creates the settings
 * panel and mounts the dark/light mode toggle in the top bar.
 */
function onload({ extensionAPI }: OnloadArgs) {
  setSettingDefault(extensionAPI, SETTING_APPEARANCE, APPEARANCE_AUTO);
  setSettingDefault(extensionAPI, SETTING_THEME, THEME_BLUEPRINT);
  setSettingDefault(extensionAPI, SETTING_GRUVBOX_CONTRAST, CONTRAST_MEDIUM);

  applyStoredTheme(extensionAPI);
  createThemeSettings(extensionAPI);
  createToggle(extensionAPI);
}

/**
 * Roam Depot onunload hook.
 * Removes the theme stylesheet, the contrast classes and the dark/light mode
 * toggle from the DOM.
 */
function onunload() {
  removeTheme();
  destroyToggle();
}

export default {
  onload: onload,
  onunload: onunload,
};
