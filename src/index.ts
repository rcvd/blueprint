/**
 * Blueprint — Roam Research theme extension entry point.
 *
 * The compiled theme (`themes/blueprint.css`, produced by `npx gulp css`)
 * is bundled as a string by webpack and injected as a `<style>` element.
 *
 * Exports `{ onload, onunload }` as a default module (Roam Depot convention).
 */
import { createToggle, destroyToggle } from "./components/dm-toggle";
import { SETTING_APPEARANCE, STYLE_ELEMENT_ID, APPEARANCE_AUTO } from "./constants";
import type { ExtensionAPI, OnloadArgs } from "./types";
import blueprintCss from "./themes/blueprint.css";

/**
 * Injects the Blueprint CSS into the document.
 * Removes any previously injected style element first.
 */
function loadSystem() {
  const existingStyle = document.getElementById(STYLE_ELEMENT_ID);
  if (existingStyle) {
    existingStyle.remove();
  }

  const head = document.getElementsByTagName("head")[0];
  const style = document.createElement("style");
  style.id = STYLE_ELEMENT_ID;
  style.textContent = blueprintCss;
  head.appendChild(style);
}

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
 * Injects the theme CSS, initialises the appearance setting,
 * and mounts the dark/light mode toggle in the top bar.
 */
function onload({ extensionAPI }: OnloadArgs) {
  loadSystem();

  setSettingDefault(extensionAPI, SETTING_APPEARANCE, APPEARANCE_AUTO);

  createToggle(extensionAPI);
}

/**
 * Roam Depot onunload hook.
 * Removes the injected CSS and the dark/light mode toggle from the DOM.
 */
function onunload() {
  const existingStyle = document.getElementById(STYLE_ELEMENT_ID);
  if (existingStyle) {
    existingStyle.remove();
  }

  destroyToggle();
}

export default {
  onload: onload,
  onunload: onunload,
};