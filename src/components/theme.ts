/**
 * Theme selection: which stylesheet is injected (Blueprint or Gruvbox) and, for
 * Gruvbox, which contrast level its main background uses.
 *
 * Both choices are extension settings (`bp-theme`, `bp-gruvbox-contrast`), shown in
 * the Roam Depot settings panel. Changing one applies at once: the single theme
 * `<style>` element gets the other stylesheet's text, and the contrast is a class on
 * `<html>`. The appearance mode (Auto/Dark/Light, see dm-toggle) is not touched.
 */
import blueprintCss from "../themes/blueprint.css";
import gruvboxCss from "../themes/gruvbox.css";
import {
  CONTRAST_HARD,
  CONTRAST_MEDIUM,
  CONTRAST_SOFT,
  CONTRASTS,
  CSS_CLASS_GRUVBOX_HARD,
  CSS_CLASS_GRUVBOX_SOFT,
  SETTING_GRUVBOX_CONTRAST,
  SETTING_THEME,
  STYLE_ELEMENT_ID,
  THEME_BLUEPRINT,
  THEME_GRUVBOX,
  THEMES,
} from "../constants";
import type { ExtensionAPI } from "../types";

type Theme = (typeof THEMES)[number];
type Contrast = (typeof CONTRASTS)[number];

const STYLESHEETS: Record<Theme, string> = {
  [THEME_BLUEPRINT]: blueprintCss,
  [THEME_GRUVBOX]: gruvboxCss,
};

const CONTRAST_CLASSES: Partial<Record<Contrast, string>> = {
  [CONTRAST_HARD]: CSS_CLASS_GRUVBOX_HARD,
  [CONTRAST_SOFT]: CSS_CLASS_GRUVBOX_SOFT,
};

const isTheme = (value: unknown): value is Theme => (THEMES as readonly unknown[]).includes(value);
const isContrast = (value: unknown): value is Contrast => (CONTRASTS as readonly unknown[]).includes(value);

/** The stored theme, or Blueprint when nothing valid is stored. */
export function storedTheme(extensionAPI: ExtensionAPI): Theme {
  const value = extensionAPI.settings.get(SETTING_THEME);
  return isTheme(value) ? value : THEME_BLUEPRINT;
}

/** The stored Gruvbox contrast, or medium when nothing valid is stored. */
export function storedContrast(extensionAPI: ExtensionAPI): Contrast {
  const value = extensionAPI.settings.get(SETTING_GRUVBOX_CONTRAST);
  return isContrast(value) ? value : CONTRAST_MEDIUM;
}

function clearContrastClasses() {
  document.documentElement.classList.remove(CSS_CLASS_GRUVBOX_HARD, CSS_CLASS_GRUVBOX_SOFT);
}

/**
 * Injects the theme's stylesheet into the single theme `<style>` element (creating
 * it if needed) and sets the contrast class. The contrast only applies to Gruvbox.
 */
export function applyTheme(theme: Theme, contrast: Contrast) {
  let style = document.getElementById(STYLE_ELEMENT_ID);
  if (!style) {
    style = document.createElement("style");
    style.id = STYLE_ELEMENT_ID;
    document.head.appendChild(style);
  }
  const css = STYLESHEETS[theme];
  if (style.textContent !== css) style.textContent = css;

  clearContrastClasses();
  const contrastClass = theme === THEME_GRUVBOX ? CONTRAST_CLASSES[contrast] : undefined;
  if (contrastClass) document.documentElement.classList.add(contrastClass);
}

/** Applies the stored theme and contrast. */
export function applyStoredTheme(extensionAPI: ExtensionAPI) {
  applyTheme(storedTheme(extensionAPI), storedContrast(extensionAPI));
}

/** Delays after which a change Roam reported in an unrecognized shape is read back from the settings. */
const READ_BACK_DELAYS_MS = [0, 300];

/** The chosen item from what Roam passes to a select's onChange: the item itself, a change event, or `{ value }`. */
function chosenItem(value: unknown, valid: (value: unknown) => boolean): string | undefined {
  const record = (v: unknown) => (typeof v === "object" && v !== null ? (v as Record<string, unknown>) : undefined);
  const candidates = [value, record(record(value)?.target)?.value, record(record(value)?.currentTarget)?.value, record(value)?.value];
  return candidates.find(valid) as string | undefined;
}

/**
 * Stores a setting chosen in the panel and applies it at once. The chosen item is
 * applied directly, because Roam may store the setting only after this handler
 * returns, and `settings.get` may still return the previous value right after `set`.
 * The other setting is read from the store. If the argument has no recognizable item,
 * the stored settings are applied now and again once Roam has stored the change.
 */
function onSettingChange(extensionAPI: ExtensionAPI, key: string, valid: (value: unknown) => boolean) {
  return (value: unknown) => {
    const chosen = chosenItem(value, valid);
    if (chosen === undefined) {
      applyStoredTheme(extensionAPI);
      for (const delay of READ_BACK_DELAYS_MS) setTimeout(() => applyStoredTheme(extensionAPI), delay);
      return;
    }
    extensionAPI.settings.set(key, chosen);
    const theme = key === SETTING_THEME ? (chosen as Theme) : storedTheme(extensionAPI);
    const contrast = key === SETTING_GRUVBOX_CONTRAST ? (chosen as Contrast) : storedContrast(extensionAPI);
    applyTheme(theme, contrast);
  };
}

/** Creates the extension's settings panel with the theme and contrast settings. */
export function createThemeSettings(extensionAPI: ExtensionAPI) {
  extensionAPI.settings.panel?.create({
    tabTitle: "Blueprint",
    settings: [
      {
        id: SETTING_THEME,
        name: "Theme",
        description: "Color theme. Gruvbox follows the same Auto, Dark and Light modes as Blueprint.",
        action: { type: "select", items: [...THEMES], onChange: onSettingChange(extensionAPI, SETTING_THEME, isTheme) },
      },
      {
        id: SETTING_GRUVBOX_CONTRAST,
        name: "Gruvbox contrast",
        description: "Background contrast of the Gruvbox theme: medium, hard (darker in Dark, lighter in Light) or soft.",
        action: { type: "select", items: [...CONTRASTS], onChange: onSettingChange(extensionAPI, SETTING_GRUVBOX_CONTRAST, isContrast) },
      },
    ],
  });
}

/** Removes the theme stylesheet and the contrast classes. */
export function removeTheme() {
  document.getElementById(STYLE_ELEMENT_ID)?.remove();
  clearContrastClasses();
}
