(() => {
  const root = document.querySelector("[data-coming-soon]");
  const button = document.querySelector("[data-motion-toggle]");
  if (!root || !button) return;

  const iconPath = button.querySelector("path");
  const label = button.querySelector("[data-motion-label]");
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  let paused = false;

  const pauseIcon = "M2.25 2H4.75V10H2.25V2ZM7.25 2H9.75V10H7.25V2Z";
  const playIcon = "M2.5 1.75L10.25 6L2.5 10.25V1.75Z";

  function syncVisibility() {
    button.hidden = query.matches;
  }

  button.addEventListener("click", () => {
    paused = !paused;
    root.dataset.motion = paused ? "paused" : "running";
    button.setAttribute("aria-pressed", String(paused));
    button.setAttribute(
      "aria-label",
      paused ? "Resume background motion" : "Pause background motion"
    );
    if (iconPath) iconPath.setAttribute("d", paused ? playIcon : pauseIcon);
    if (label) label.textContent = paused ? "Play motion" : "Pause motion";
  });

  syncVisibility();
  query.addEventListener("change", syncVisibility);
})();
