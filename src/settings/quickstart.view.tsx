import {
  DialogButton,
  DialogControlsSectionHeader,
  Focusable,
  ScrollPanelGroup,
} from "@decky/ui";
import type { FC, ReactElement } from "react";
import { EditorNavigation } from "../shared/navigation.service";
import { ADD_RIG, QUICKSTART } from "../shared/product.messages";
import { DOWNLOAD_PAGE_URL } from "../shared/product.consts";
import {
  QUICKSTART_PROBLEMS,
  QUICKSTART_SETUP,
  QUICKSTART_STEPS,
  QUICKSTART_TROUBLE,
  QUICKSTART_WAKE,
  QUICKSTART_WAKE_PATH,
  QUICKSTART_WAKE_PROBLEM,
  QUICKSTART_WAKE_TEXT,
} from "./quickstart.messages";
import { quickstartText } from "./quickstart.utils";
import type {
  QuickstartProblem,
  ScrollPanelGroupProps,
} from "./quickstart.types";
import { buttonStyle } from "./settings.styles";
import {
  quickstartContentStyle,
  quickstartFixListStyle,
  quickstartFixStyle,
  quickstartProblemStyle,
  quickstartScrollStyle,
  quickstartSectionStyle,
  quickstartStepBodyStyle,
  quickstartStepNumberStyle,
  quickstartStepStyle,
  quickstartStepsStyle,
  quickstartTextStyle,
  quickstartUrlStyle,
} from "./quickstart.styles";
import { SettingsLayout } from "./settings-layout.view";

// ? Steam's scroll panel group takes focusable and style, but @decky/ui types it with
// ? children only. Unlike the plain scroll panel, it lets the D-pad scroll a focused child
// ? taller than the panel.
const QuickstartScroll = ScrollPanelGroup as FC<ScrollPanelGroupProps>;

function Problem({ problem, fixes }: QuickstartProblem): ReactElement {
  return (
    <>
      <p style={quickstartProblemStyle}>{problem}</p>
      {fixes.length === 1 ? (
        <p style={quickstartFixStyle}>{quickstartText(fixes[0])}</p>
      ) : (
        <ul style={quickstartFixListStyle}>
          {fixes.map((fix) => (
            <li key={fix}>{quickstartText(fix)}</li>
          ))}
        </ul>
      )}
    </>
  );
}

export function QuickstartView(): ReactElement {
  return (
    <SettingsLayout
      title={QUICKSTART}
      embedded
      action={
        <DialogButton
          style={buttonStyle}
          onClick={() => EditorNavigation.open(null)}
        >
          {ADD_RIG}
        </DialogButton>
      }
    >
      {/* ? One focus target in a scroll panel: the D-pad scrolls the text instead of jumping between blocks. */}
      <QuickstartScroll focusable={false} style={quickstartScrollStyle}>
        {/* ? A Focusable is only a focus stop with a handler; pressing A on the text does nothing. */}
        <Focusable
          onActivate={() => {}}
          noFocusRing
          style={quickstartContentStyle}
        >
          <DialogControlsSectionHeader>
            {QUICKSTART_SETUP}
          </DialogControlsSectionHeader>
          <ol style={quickstartStepsStyle}>
            {QUICKSTART_STEPS.map((step, index) => (
              <li key={step} style={quickstartStepStyle}>
                <span aria-hidden="true" style={quickstartStepNumberStyle}>
                  {index + 1}
                </span>
                <div style={quickstartStepBodyStyle}>
                  {quickstartText(step)}
                  {index === 0 && (
                    <div style={quickstartUrlStyle}>{DOWNLOAD_PAGE_URL}</div>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <div style={quickstartSectionStyle}>
            <DialogControlsSectionHeader>
              {QUICKSTART_WAKE}
            </DialogControlsSectionHeader>
          </div>
          <p style={quickstartTextStyle}>
            {quickstartText(QUICKSTART_WAKE_TEXT)}
          </p>
          <p style={quickstartTextStyle}>
            {quickstartText(QUICKSTART_WAKE_PATH)}
          </p>
          <Problem {...QUICKSTART_WAKE_PROBLEM} />
          <div style={quickstartSectionStyle}>
            <DialogControlsSectionHeader>
              {QUICKSTART_TROUBLE}
            </DialogControlsSectionHeader>
          </div>
          {QUICKSTART_PROBLEMS.map((item) => (
            <Problem key={item.problem} {...item} />
          ))}
        </Focusable>
      </QuickstartScroll>
    </SettingsLayout>
  );
}
