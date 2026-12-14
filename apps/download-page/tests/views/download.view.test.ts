// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import { renderChoice } from "@download/views/download.view";
import type { DownloadLink } from "@download/types/download.types";

const SHELL = `
  <p data-text="message" hidden></p>
  <a data-link="windows-x86_64" hidden></a>
  <a data-link="windows-aarch64" hidden></a>
  <h2 data-text="cliHeading" hidden></h2>
  <a data-link="latest" hidden></a>
`;

const link = (
  id: "windows-x86_64" | "latest",
  primary: boolean,
): DownloadLink => ({
  id,
  label: `label ${id}`,
  href: `https://example.com/${id}`,
  primary,
});

const anchor = (id: string): HTMLAnchorElement => {
  const element = document.querySelector<HTMLAnchorElement>(
    `[data-link='${id}']`,
  );
  if (element === null) throw new Error(`no ${id}`);
  return element;
};

beforeEach(() => {
  document.body.innerHTML = SHELL;
});

describe("renderChoice", () => {
  it("shows only the chosen links with their text and target", () => {
    renderChoice({
      message: null,
      cliHeading: null,
      links: [link("windows-x86_64", true)],
    });
    expect(anchor("windows-x86_64").hidden).toBe(false);
    expect(anchor("windows-x86_64").textContent).toBe("label windows-x86_64");
    expect(anchor("windows-x86_64").href).toBe(
      "https://example.com/windows-x86_64",
    );
    expect(anchor("windows-aarch64").hidden).toBe(true);
    expect(anchor("latest").hidden).toBe(true);
  });

  it("marks only the primary link", () => {
    renderChoice({
      message: null,
      cliHeading: null,
      links: [link("windows-x86_64", true), link("latest", false)],
    });
    expect(anchor("windows-x86_64").hasAttribute("data-primary")).toBe(true);
    expect(anchor("latest").hasAttribute("data-primary")).toBe(false);
  });

  it("shows the message and the heading when there are any", () => {
    renderChoice({
      message: "Hello",
      cliHeading: "Heading",
      links: [],
    });
    expect(
      document.querySelector<HTMLElement>("[data-text='message']")?.textContent,
    ).toBe("Hello");
    expect(
      document.querySelector<HTMLElement>("[data-text='message']")?.hidden,
    ).toBe(false);
    expect(
      document.querySelector<HTMLElement>("[data-text='cliHeading']")?.hidden,
    ).toBe(false);
  });

  it("keeps the message and the heading hidden without them", () => {
    renderChoice({ message: null, cliHeading: null, links: [] });
    expect(
      document.querySelector<HTMLElement>("[data-text='message']")?.hidden,
    ).toBe(true);
    expect(
      document.querySelector<HTMLElement>("[data-text='cliHeading']")?.hidden,
    ).toBe(true);
  });
});
