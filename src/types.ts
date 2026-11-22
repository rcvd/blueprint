/** A `select` setting in the extension's Roam Depot settings panel. */
export interface SelectSetting {
  id: string;
  name: string;
  description?: string;
  action: {
    type: "select";
    items: string[];
    /** Roam passes the selected item; the handler does not rely on the exact shape. */
    onChange?: (value: unknown) => void;
  };
}

/** Minimal type for the Roam extension API settings subset we use. */
export interface ExtensionAPI {
  settings: {
    get: (key: string) => string | null;
    set: (key: string, value: string) => void;
    /** The Roam Depot settings panel; absent in tests that do not need it. */
    panel?: {
      create: (config: { tabTitle: string; settings: SelectSetting[] }) => void;
    };
  };
}
/** Argument Roam Depot passes to an extension's `onload` (subset we use). */
export interface OnloadArgs {
  extensionAPI: ExtensionAPI;
}
