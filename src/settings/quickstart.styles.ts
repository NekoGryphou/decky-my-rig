import type { CSSProperties } from "react";
// ? Quickstart decorations use the text colour and opacity only: themes recolour Steam's
// ? palette variables, so fixed colours would clash.
export const quickstartTextStyle: CSSProperties = {
  margin: "0 0 10px",
  lineHeight: 1.5,
};
export const quickstartStepsStyle: CSSProperties = {
  listStyle: "none",
  margin: 0,
  padding: 0,
};
export const quickstartStepStyle: CSSProperties = {
  display: "flex",
  alignItems: "flex-start",
  gap: "14px",
  margin: "0 0 18px",
};
export const quickstartStepNumberStyle: CSSProperties = {
  flexShrink: 0,
  boxSizing: "border-box",
  width: "26px",
  height: "26px",
  marginTop: "1px",
  border: "2px solid currentColor",
  borderRadius: "50%",
  fontSize: "14px",
  fontWeight: "bold",
  lineHeight: "22px",
  textAlign: "center",
};
export const quickstartStepBodyStyle: CSSProperties = {
  flex: 1,
  minWidth: 0,
  margin: 0,
  lineHeight: 1.5,
};
// ? The address is typed on the PC, so it gets its own framed line.
export const quickstartUrlStyle: CSSProperties = {
  width: "fit-content",
  maxWidth: "100%",
  boxSizing: "border-box",
  marginTop: "10px",
  padding: "10px 16px",
  border: "2px solid currentColor",
  borderRadius: "4px",
  fontSize: "1.2em",
  fontWeight: "bold",
  letterSpacing: "0.02em",
  overflowWrap: "anywhere",
  userSelect: "all",
};
export const quickstartCodeStyle: CSSProperties = {
  padding: "1px 6px",
  border: "1px solid currentColor",
  borderRadius: "3px",
  fontFamily: "Consolas, ui-monospace, monospace",
  fontSize: "0.92em",
};
export const quickstartKeyStyle: CSSProperties = {
  padding: "1px 8px",
  border: "1px solid currentColor",
  borderRadius: "2px",
  fontFamily: "inherit",
  fontSize: "0.92em",
  fontWeight: 600,
  whiteSpace: "nowrap",
};
export const quickstartProblemStyle: CSSProperties = {
  margin: "0 0 4px",
  fontWeight: "bold",
};
export const quickstartFixStyle: CSSProperties = {
  margin: "0 0 18px",
  lineHeight: 1.5,
  opacity: 0.8,
};
export const quickstartFixListStyle: CSSProperties = {
  ...quickstartFixStyle,
  paddingLeft: "20px",
};
export const quickstartSectionStyle: CSSProperties = { marginTop: "24px" };
export const quickstartScrollStyle: CSSProperties = { flex: 1, minHeight: 0 };
export const quickstartContentStyle: CSSProperties = { paddingBottom: "48px" };
