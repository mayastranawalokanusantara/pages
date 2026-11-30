const STORAGE_KEY = "mayastra-theme";
const root = document.documentElement;
const media = window.matchMedia("(prefers-color-scheme: dark)");

function readStored() {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function store(theme) {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    return;
  }
}

function preferred() {
  return media.matches ? "dark" : "light";
}

function updateControls(theme) {
  const next = theme === "dark" ? "light" : "dark";
  const label = `Switch to ${next} theme`;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", theme === "dark" ? "#050505" : "#fafafa");
  }
  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
    button.setAttribute("aria-pressed", String(theme === "dark"));
  });
}

function apply(theme, persist) {
  root.dataset.theme = theme;
  updateControls(theme);
  if (persist) {
    store(theme);
  }
}

export function initTheme() {
  const initial = readStored() ?? (root.dataset.theme === "dark" ? "dark" : preferred());
  apply(initial, false);

  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      apply(root.dataset.theme === "dark" ? "light" : "dark", true);
    });
  });

  media.addEventListener("change", (event) => {
    if (readStored()) {
      return;
    }
    apply(event.matches ? "dark" : "light", false);
  });
}
