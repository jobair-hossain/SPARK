/* SPARK interactions only. All website wording stays in index.html. */

function activate(group, target) {
  document.querySelectorAll(`[data-tab-group="${group}"]`).forEach((button) => {
    const selected = button.dataset.target === target;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-selected", String(selected));
    if (button.hasAttribute("aria-pressed")) button.setAttribute("aria-pressed", String(selected));
  });

  document.querySelectorAll(`[data-panel-group="${group}"]`).forEach((panel) => {
    panel.hidden = panel.dataset.panel !== target;
  });
}

document.querySelectorAll("[data-tab-group]").forEach((button) => {
  button.addEventListener("click", () => activate(button.dataset.tabGroup, button.dataset.target));
});

document.querySelectorAll(".mobile-menu a").forEach((link) => {
  link.addEventListener("click", () => link.closest("details").removeAttribute("open"));
});

document.getElementById("current-year").textContent = new Date().getFullYear();
