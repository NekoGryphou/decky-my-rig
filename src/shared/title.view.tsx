import { DialogButton, Focusable, staticClasses } from "@decky/ui";
import { FaCog } from "react-icons/fa";
import { PRODUCT_NAME, SETTINGS_LABEL } from "./product.messages";
import { SettingsNavigation } from "./navigation.service";
import { titleButtonStyle, titleStyle, titleTextStyle } from "./title.styles";

export function TitleView() {
  return (
    <Focusable className={staticClasses.Title} style={titleStyle}>
      <div style={titleTextStyle}>{PRODUCT_NAME}</div>
      <DialogButton
        aria-label={SETTINGS_LABEL}
        style={titleButtonStyle}
        onClick={() => void SettingsNavigation.open()}
      >
        <FaCog size="0.9em" />
      </DialogButton>
    </Focusable>
  );
}
