/** Minimal type for the Roam extension API settings subset we use. */
export interface ExtensionAPI {
  settings: {
    get: (key: string) => string | null;
    set: (key: string, value: string) => void;
  };
}
/** Argument Roam Depot passes to an extension's `onload` (subset we use). */
export interface OnloadArgs {
  extensionAPI: ExtensionAPI;
}
