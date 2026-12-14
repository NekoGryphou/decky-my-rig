import type { DownloadChoice } from "@download/types/download.types";

/**
 * @private
 * @desc Sets the text of an element and reveals it.
 *
 * @param element - The element to fill.
 * @param text - The text to show.
 */
function show(element: HTMLElement, text: string): void {
  element.textContent = text;
  element.hidden = false;
}

/**
 * @export
 * @desc Fills the static shell of the page with the message, the heading and the download links.
 *
 * @param choice - What the page shows.
 */
export function renderChoice(choice: DownloadChoice): void {
  for (const element of document.querySelectorAll<HTMLElement>(
    "[data-text='message']",
  )) {
    if (choice.message !== null) show(element, choice.message);
  }
  for (const element of document.querySelectorAll<HTMLElement>(
    "[data-text='cliHeading']",
  )) {
    if (choice.cliHeading !== null) show(element, choice.cliHeading);
  }
  for (const element of document.querySelectorAll<HTMLAnchorElement>(
    "[data-link]",
  )) {
    const link = choice.links.find(
      (each) => each.id === element.dataset["link"],
    );
    if (link === undefined) continue;
    element.href = link.href;
    show(element, link.label);
    if (link.primary) element.dataset["primary"] = "";
  }
}
