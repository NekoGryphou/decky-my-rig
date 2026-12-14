import {
  DialogButton,
  DialogControlsSection,
  Field,
  Navigation,
} from "@decky/ui";
import type { ReactElement } from "react";
import { AUTHOR, LICENSE, REPOSITORY_URL } from "./credits.consts";
import {
  CREDITS_AUTHOR,
  CREDITS_GITHUB,
  CREDITS_LICENSE,
  CREDITS_SOURCE,
  CREDITS_VERSION,
  PAGE_CREDITS,
} from "./credits.messages";
import { buttonStyle } from "./settings.styles";
import { SettingsLayout } from "./settings-layout.view";

/** The plugin's version, author, licence and a link to its source code. */
export function CreditsView(): ReactElement {
  return (
    <SettingsLayout title={PAGE_CREDITS} embedded>
      <DialogControlsSection>
        <Field label={CREDITS_VERSION}>{__PLUGIN_VERSION__}</Field>
        <Field label={CREDITS_AUTHOR}>{AUTHOR}</Field>
        <Field label={CREDITS_LICENSE}>{LICENSE}</Field>
        <Field label={CREDITS_SOURCE} childrenContainerWidth="min">
          <DialogButton
            style={buttonStyle}
            onClick={() => Navigation.NavigateToExternalWeb(REPOSITORY_URL)}
          >
            {CREDITS_GITHUB}
          </DialogButton>
        </Field>
      </DialogControlsSection>
    </SettingsLayout>
  );
}
