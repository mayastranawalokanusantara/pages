const PROFILE_URL = "https://api.github.com/users/gtkrshnaaa";
const CONTRIBUTIONS_URL = "https://github-contributions-api.jogruber.de/v4/gtkrshnaaa?y=last";
const number = new Intl.NumberFormat("en-US");
const monthYear = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" });
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

let loading = false;

function setStatus(message, state) {
  const status = document.querySelector("[data-contrib-status]");
  if (!status) {
    return;
  }
  status.textContent = message;
  status.dataset.state = state;
}

function setText(selector, value) {
  const node = document.querySelector(selector);
  if (node) {
    node.textContent = value;
  }
}

function buildWeeks(days) {
  const weeks = [];
  let week = new Array(7).fill(null);
  for (const day of days) {
    const weekday = new Date(`${day.date}T00:00:00Z`).getUTCDay();
    if (weekday === 0 && week.some(Boolean)) {
      weeks.push(week);
      week = new Array(7).fill(null);
    }
    week[weekday] = day;
  }
  if (week.some(Boolean)) {
    weeks.push(week);
  }
  return weeks;
}

function renderContributions(days) {
  const grid = document.querySelector("[data-contrib-grid]");
  if (!grid) {
    return;
  }
  const fragment = document.createDocumentFragment();
  for (const week of buildWeeks(days)) {
    const column = document.createElement("div");
    column.className = "contrib-week";
    for (const day of week) {
      const cell = document.createElement("span");
      if (!day) {
        cell.className = "contrib-day contrib-day-empty";
      } else {
        const level = Math.min(4, Math.max(0, Number(day.level) || 0));
        cell.className = `contrib-day contrib-level-${level}`;
        cell.title = `${number.format(day.count)} contribution${day.count === 1 ? "" : "s"} on ${day.date}`;
      }
      column.append(cell);
    }
    fragment.append(column);
  }
  grid.replaceChildren(fragment);
}

async function loadProfile() {
  const response = await fetch(PROFILE_URL, {
    cache: "no-store",
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!response.ok) {
    throw new Error(`GitHub profile request failed with ${response.status}`);
  }
  const profile = await response.json();
  setText("[data-github-repos]", number.format(profile.public_repos ?? 0));
  setText("[data-github-followers]", number.format(profile.followers ?? 0));
  setText("[data-github-since]", monthYear.format(new Date(profile.created_at)));
}

async function loadContributions() {
  const response = await fetch(CONTRIBUTIONS_URL, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Contribution request failed with ${response.status}`);
  }
  const data = await response.json();
  const total = Number(data.total?.lastYear ?? 0);
  setText("[data-contrib-total]", number.format(total));
  renderContributions(data.contributions ?? []);
  return total;
}

async function loadGithub() {
  if (loading) {
    return;
  }
  loading = true;
  const panel = document.querySelector("[data-github]");
  panel?.setAttribute("aria-busy", "true");
  setStatus("Loading live GitHub data...", "loading");

  const [profile, contributions] = await Promise.allSettled([loadProfile(), loadContributions()]);

  if (profile.status === "rejected" && contributions.status === "rejected") {
    setStatus("Live GitHub data is unavailable right now. Open the profile on GitHub.", "error");
  } else if (profile.status === "rejected") {
    setStatus("Contributions are live. Profile stats are temporarily unavailable.", "error");
  } else if (contributions.status === "rejected") {
    setStatus("Profile stats are live. Contributions are temporarily unavailable.", "error");
  } else {
    setStatus(`Live from GitHub at ${clock.format(new Date())} UTC+7`, "live");
  }

  panel?.setAttribute("aria-busy", "false");
  loading = false;
}

export function initGithub() {
  if (!document.querySelector("[data-github]")) {
    return;
  }
  document.querySelector("[data-github-refresh]")?.addEventListener("click", () => {
    void loadGithub();
  });
  void loadGithub();
}

initGithub();
