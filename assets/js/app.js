import { initTheme } from "./theme.js";
import { initNav } from "./nav.js";
import { initReveal } from "./reveal.js";
import { initContactForm, initCopyButtons, initYear } from "./contact.js";
import { initClock } from "./clock.js";

initTheme();
initNav();
initReveal();
initContactForm();
initCopyButtons();
initYear();
initClock();

document.documentElement.dataset.ready = "true";
