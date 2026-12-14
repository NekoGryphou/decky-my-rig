import { Navigation } from "@decky/ui";
import { api } from "./api.service";
import {
  SETTINGS_EDITOR_ROUTE,
  SETTINGS_QUICKSTART_ROUTE,
  SETTINGS_RIGS_ROUTE,
} from "./routes.consts";

export class EditorNavigation {
  private static pcId: string | null = null;
  private static listeners = new Set<() => void>();
  public static getSnapshot = (): string | null => EditorNavigation.pcId;
  public static subscribe = (listener: () => void): (() => void) => {
    EditorNavigation.listeners.add(listener);
    return () => {
      EditorNavigation.listeners.delete(listener);
    };
  };
  public static reset(): void {
    this.select(null);
  }
  public static open(id: string | null): void {
    this.select(id);
    Navigation.CloseSideMenus();
    Navigation.Navigate(SETTINGS_EDITOR_ROUTE);
  }
  private static select(id: string | null): void {
    if (this.pcId === id) return;
    this.pcId = id;
    for (const listener of this.listeners) listener();
  }
}

/** Opens the settings on the page the user needs first. */
export class SettingsNavigation {
  private static opening = false;

  /** Goes to the Quickstart until a rig was saved once, otherwise to the rig list. A tap while that is being
   * looked up is ignored, so a double tap opens the settings once. */
  public static async open(): Promise<void> {
    if (this.opening) return;
    this.opening = true;
    try {
      const route = await api
        .fetchSettings()
        .then(({ setup_seen }) =>
          setup_seen ? SETTINGS_RIGS_ROUTE : SETTINGS_QUICKSTART_ROUTE,
        )
        .catch(() => SETTINGS_RIGS_ROUTE);
      this.go(route);
    } finally {
      this.opening = false;
    }
  }
  public static openQuickstart(): void {
    this.go(SETTINGS_QUICKSTART_ROUTE);
  }
  private static go(route: string): void {
    Navigation.CloseSideMenus();
    Navigation.Navigate(route);
  }
}
