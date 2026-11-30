const DESKTOP = "(min-width: 961px)";

export function initNav() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-mobile-menu]");
  if (!toggle || !menu) {
    return;
  }

  const close = (restoreFocus) => {
    if (menu.hidden) {
      return;
    }
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
    if (restoreFocus) {
      toggle.focus();
    }
  };

  const open = () => {
    menu.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("nav-open");
    const first = menu.querySelector("a, button");
    if (first) {
      first.focus();
    }
  };

  toggle.addEventListener("click", () => {
    if (menu.hidden) {
      open();
    } else {
      close(false);
    }
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => close(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      close(true);
    }
  });

  const desktop = window.matchMedia(DESKTOP);
  desktop.addEventListener("change", (event) => {
    if (event.matches) {
      close(false);
    }
  });
}
