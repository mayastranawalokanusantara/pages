import { initTheme } from "./theme.js";
import { initNav } from "./nav.js";
import { initReveal } from "./reveal.js";
import { initContactForm, initCopyButtons, initYear } from "./contact.js";

initTheme();
initNav();
initReveal();
initContactForm();
initCopyButtons();
initYear();

document.documentElement.dataset.ready = "true";
