import type { ReactNode } from "react";
import { quickstartCodeStyle, quickstartKeyStyle } from "./quickstart.styles";

// - **bold**, `code` and [button label]: the only marks the Quickstart texts use.
const MARKS = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\])/;

/** Turns a Quickstart text's marks into bold words, code and button labels. */
export function quickstartText(text: string): ReactNode[] {
  return text.split(MARKS).map((part, index) => {
    // ? With a capturing pattern, split puts the marks at odd positions; the rest is plain text, whatever it starts with.
    if (index % 2 === 0) return part;
    if (part.startsWith("**"))
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`"))
      return (
        <code key={index} style={quickstartCodeStyle}>
          {part.slice(1, -1)}
        </code>
      );
    return (
      <kbd key={index} style={quickstartKeyStyle}>
        {part.slice(1, -1)}
      </kbd>
    );
  });
}
