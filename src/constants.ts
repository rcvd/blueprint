export const SETTING_APPEARANCE = "bp-appearance";

export const STYLE_ELEMENT_ID = "blueprint-css";

export const TOGGLE_ID_PREFIX = "blueprintToggleDarkMode";
export const CSS_CLASS_TOGGLE = "blueprint-dm-toggle";
export const CSS_CLASS_ICON = "blueprint-toggle-icon";
export const CSS_CLASS_DARK = "bp3-dark";
export const CSS_CLASS_LIGHT = "bp3-light";

export const APPEARANCE_AUTO = "Auto";
export const APPEARANCE_DARK = "Dark";
export const APPEARANCE_LIGHT = "Light";

export const ICON_CLEAN = "clean";
export const ICON_MOON = "moon";
export const ICON_FLASH = "flash";
export const SETTING_THEME = "bp-theme";
export const SETTING_GRUVBOX_CONTRAST = "bp-gruvbox-contrast";

export const THEME_BLUEPRINT = "Blueprint";
export const THEME_GRUVBOX = "Gruvbox";
export const THEMES = [THEME_BLUEPRINT, THEME_GRUVBOX] as const;

export const CONTRAST_MEDIUM = "medium";
export const CONTRAST_HARD = "hard";
export const CONTRAST_SOFT = "soft";
export const CONTRASTS = [CONTRAST_MEDIUM, CONTRAST_HARD, CONTRAST_SOFT] as const;

/** Classes on `<html>` that switch Gruvbox's main background; medium needs none. */
export const CSS_CLASS_GRUVBOX_HARD = "bp-gruvbox-hard";
export const CSS_CLASS_GRUVBOX_SOFT = "bp-gruvbox-soft";
