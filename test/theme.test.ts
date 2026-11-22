import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it, vi } from "vitest";
import extension from "../src/index";
import {
  APPEARANCE_DARK,
  CSS_CLASS_GRUVBOX_HARD,
  CSS_CLASS_GRUVBOX_SOFT,
  SETTING_APPEARANCE,
  SETTING_GRUVBOX_CONTRAST,
  SETTING_THEME,
  STYLE_ELEMENT_ID,
} from "../src/constants";
import type { ExtensionAPI, SelectSetting } from "../src/types";

// Fixed paths: Vite rewrites `new URL()` with a template string into a glob import.
const here = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const blueprint = readFileSync(here("../src/themes/blueprint.css"), "utf8");
const gruvbox = readFileSync(here("../src/themes/gruvbox.css"), "utf8");

/** An extension API with an in-memory store and a captured settings panel. */
function stub(stored: Record<string, string> = {}) {
  const store = new Map(Object.entries(stored));
  const panel: { settings: SelectSetting[] } = { settings: [] };
  const extensionAPI: ExtensionAPI = {
    settings: {
      get: (key) => store.get(key) ?? null,
      set: (key, value) => void store.set(key, value),
      panel: { create: (config) => void (panel.settings = config.settings) },
    },
  };
  const choose = (id: string, value: unknown) => panel.settings.find((s) => s.id === id)?.action.onChange?.(value);
  return { extensionAPI, store, panel, choose };
}

const styles = () => document.querySelectorAll(`#${STYLE_ELEMENT_ID}`);
const styleText = () => document.getElementById(STYLE_ELEMENT_ID)?.textContent;
const hasClass = (cls: string) => document.documentElement.classList.contains(cls);

afterEach(() => {
  extension.onunload();
  document.body.innerHTML = "";
});

describe("theme selection", () => {
  it("injects Blueprint without a contrast class when nothing is stored, and stores the defaults", () => {
    const { extensionAPI, store } = stub();
    extension.onload({ extensionAPI });
    expect(styleText()).toBe(blueprint);
    expect(hasClass(CSS_CLASS_GRUVBOX_HARD) || hasClass(CSS_CLASS_GRUVBOX_SOFT)).toBe(false);
    expect(store.get(SETTING_THEME)).toBe("Blueprint");
    expect(store.get(SETTING_GRUVBOX_CONTRAST)).toBe("medium");
  });

  it("applies a stored Gruvbox with hard contrast", () => {
    extension.onload({ extensionAPI: stub({ [SETTING_THEME]: "Gruvbox", [SETTING_GRUVBOX_CONTRAST]: "hard" }).extensionAPI });
    expect(styleText()).toBe(gruvbox);
    expect(hasClass(CSS_CLASS_GRUVBOX_HARD)).toBe(true);
  });

  it("offers both settings in the panel, defaults first", () => {
    const { extensionAPI, panel } = stub();
    extension.onload({ extensionAPI });
    expect(panel.settings.map((s) => [s.id, s.action.items])).toEqual([
      [SETTING_THEME, ["Blueprint", "Gruvbox"]],
      [SETTING_GRUVBOX_CONTRAST, ["medium", "hard", "soft"]],
    ]);
  });

  it("switches the theme in the single style element and keeps the appearance mode", () => {
    document.body.innerHTML = '<div class="rm-topbar"><span></span></div>';
    const { extensionAPI, store, choose } = stub({ [SETTING_APPEARANCE]: APPEARANCE_DARK });
    extension.onload({ extensionAPI });
    const element = document.getElementById(STYLE_ELEMENT_ID);

    choose(SETTING_THEME, "Gruvbox");
    expect(styles()).toHaveLength(1);
    expect(document.getElementById(STYLE_ELEMENT_ID)).toBe(element);
    expect(styleText()).toBe(gruvbox);
    expect(store.get(SETTING_THEME)).toBe("Gruvbox");
    expect(hasClass("bp3-dark")).toBe(true);

    choose(SETTING_THEME, "Blueprint");
    expect(styleText()).toBe(blueprint);
  });

  it("changes the contrast class without touching the stylesheet", () => {
    const { extensionAPI, choose } = stub({ [SETTING_THEME]: "Gruvbox" });
    extension.onload({ extensionAPI });
    choose(SETTING_GRUVBOX_CONTRAST, "soft");
    expect(hasClass(CSS_CLASS_GRUVBOX_SOFT)).toBe(true);
    expect(styleText()).toBe(gruvbox);
    choose(SETTING_GRUVBOX_CONTRAST, "hard");
    expect(hasClass(CSS_CLASS_GRUVBOX_SOFT)).toBe(false);
    expect(hasClass(CSS_CLASS_GRUVBOX_HARD)).toBe(true);
  });

  it("only stores the contrast while Blueprint is active", () => {
    const { extensionAPI, store, choose } = stub();
    extension.onload({ extensionAPI });
    choose(SETTING_GRUVBOX_CONTRAST, "hard");
    expect(store.get(SETTING_GRUVBOX_CONTRAST)).toBe("hard");
    expect(hasClass(CSS_CLASS_GRUVBOX_HARD)).toBe(false);
    expect(styleText()).toBe(blueprint);
  });

  it("falls back to Blueprint for an unknown stored theme, and to the stored value for an unknown panel value", () => {
    const { extensionAPI, store, choose } = stub({ [SETTING_THEME]: "Solarized" });
    extension.onload({ extensionAPI });
    expect(styleText()).toBe(blueprint);
    store.set(SETTING_THEME, "Gruvbox");
    choose(SETTING_THEME, { target: { value: "?" } });
    expect(styleText()).toBe(gruvbox);
  });

  it("applies the chosen theme at once when Roam passes a change event", () => {
    const { extensionAPI, store, choose } = stub();
    extension.onload({ extensionAPI });
    choose(SETTING_THEME, { target: { value: "Gruvbox" } });
    expect(styleText()).toBe(gruvbox);
    expect(store.get(SETTING_THEME)).toBe("Gruvbox");
    choose(SETTING_THEME, { value: "Blueprint" });
    expect(styleText()).toBe(blueprint);
  });

  it("applies the chosen theme even if settings.get still returns the previous value", () => {
    const { extensionAPI, choose } = stub({ [SETTING_GRUVBOX_CONTRAST]: "soft" });
    extension.onload({ extensionAPI });
    // A store that updates later than set() returns: get() keeps the old theme.
    extensionAPI.settings.set = () => {};
    choose(SETTING_THEME, "Gruvbox");
    expect(styleText()).toBe(gruvbox);
    expect(hasClass(CSS_CLASS_GRUVBOX_SOFT)).toBe(true);
  });

  it("reads the change back once Roam has stored it, when the argument has no recognizable item", () => {
    vi.useFakeTimers();
    try {
      const { extensionAPI, store, choose } = stub();
      extension.onload({ extensionAPI });
      choose(SETTING_THEME, undefined);
      store.set(SETTING_THEME, "Gruvbox"); // Roam stores the setting after calling onChange
      expect(styleText()).toBe(blueprint);
      vi.runAllTimers();
      expect(styleText()).toBe(gruvbox);
    } finally {
      vi.useRealTimers();
    }
  });

  it("works without a settings panel", () => {
    const { extensionAPI } = stub({ [SETTING_THEME]: "Gruvbox" });
    delete extensionAPI.settings.panel;
    extension.onload({ extensionAPI });
    expect(styleText()).toBe(gruvbox);
  });

  it("onunload removes the style element and both contrast classes", () => {
    const { extensionAPI } = stub({ [SETTING_THEME]: "Gruvbox", [SETTING_GRUVBOX_CONTRAST]: "soft" });
    extension.onload({ extensionAPI });
    extension.onunload();
    expect(styles()).toHaveLength(0);
    expect(hasClass(CSS_CLASS_GRUVBOX_SOFT) || hasClass(CSS_CLASS_GRUVBOX_HARD)).toBe(false);
  });
});
