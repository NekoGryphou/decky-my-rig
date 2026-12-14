import type { CSSProperties, PropsWithChildren } from "react";
/** A problem the Quickstart page names, with what fixes it. */
export interface QuickstartProblem {
  problem: string;
  fixes: string[];
}

/** The props Steam's scroll panel group takes; `@decky/ui` declares it with children only. */
export type ScrollPanelGroupProps = PropsWithChildren<{
  focusable: boolean;
  style: CSSProperties;
}>;
