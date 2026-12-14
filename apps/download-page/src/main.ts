import "@download/styles/variables.scss";
import "@download/styles/download-page.scss";
import { loadChoice } from "@download/services/download.service";
import { renderChoice } from "@download/views/download.view";

const choice = await loadChoice(
  window.location.search,
  window.navigator,
  window.fetch.bind(window),
);
renderChoice(choice);
