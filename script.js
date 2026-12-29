const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  siteNav?.classList.toggle("is-open", !isOpen);
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
    siteNav.classList.remove("is-open");
  });
});

const activityGrid = document.querySelector(".activity-grid");

if (activityGrid) {
  let seed = 0x4f70656e;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let rowIndex = 0; rowIndex < 5; rowIndex += 1) {
    const row = document.createElement("div");
    row.className = "activity-row";

    for (let columnIndex = 0; columnIndex < 52; columnIndex += 1) {
      const sample = random();
      const level = sample < 0.32 ? 0 : sample < 0.58 ? 1 : sample < 0.78 ? 2 : sample < 0.94 ? 3 : 4;
      const cell = document.createElement("span");
      cell.className = "activity-cell";

      if (level > 0) {
        cell.dataset.level = String(level);
      }

      if (level === 4) {
        cell.style.setProperty("--pulse-delay", `${-Math.floor(random() * 5000)}ms`);
      }

      row.append(cell);
    }

    activityGrid.append(row);
  }
}
