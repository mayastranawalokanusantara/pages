const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

export function initClock() {
  const nodes = Array.from(document.querySelectorAll("[data-clock]"));
  if (nodes.length === 0) {
    return;
  }

  const tick = () => {
    const now = new Date();
    const label = formatter.format(now);
    nodes.forEach((node) => {
      node.textContent = label;
      node.setAttribute("datetime", now.toISOString());
    });
  };

  tick();
  window.setInterval(tick, 1000);
}
