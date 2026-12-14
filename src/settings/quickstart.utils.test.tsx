import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { quickstartText } from "./quickstart.utils";

vi.mock(
  "@decky/ui",
  async () => (await import("../shared/decky.fixtures")).deckyUi,
);

describe("quickstartText", () => {
  it("keeps plain text as it is", () => {
    const { container } = render(<p>{quickstartText("Plain words.")}</p>);
    expect(container.textContent).toBe("Plain words.");
  });

  it("marks bold words, code and button labels without the marks", () => {
    const { container } = render(
      <p>
        {quickstartText(
          "Run **My Rig Host**, see `Ethernet · 1.2.3.4` and [Add PC].",
        )}
      </p>,
    );
    expect(container.textContent).toBe(
      "Run My Rig Host, see Ethernet · 1.2.3.4 and Add PC.",
    );
    expect(screen.getByText("My Rig Host").tagName).toBe("STRONG");
    expect(screen.getByText("Ethernet · 1.2.3.4").tagName).toBe("CODE");
    expect(screen.getByText("Add PC").tagName).toBe("KBD");
  });

  it("keeps plain text that starts like a mark as plain text", () => {
    const { container } = render(<p>{quickstartText("**Bold**`x and [y")}</p>);
    expect(container.textContent).toBe("Bold`x and [y");
    expect(container.querySelector("code")).toBeNull();
  });
});
