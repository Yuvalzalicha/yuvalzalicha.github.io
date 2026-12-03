(() => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-navigation");

  if (nav && toggle) {
    nav.setAttribute("aria-label", "Primary navigation");
    const setOpen = (open) => {
      nav.dataset.open = String(open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", () => setOpen(nav.dataset.open !== "true"));
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.dataset.open === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
  }
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  const toolbar = document.querySelector("[data-project-tools]");
  if (!toolbar) return;

  const input = toolbar.querySelector("[data-project-search]");
  const filters = [...toolbar.querySelectorAll("[data-filter]")];
  const count = toolbar.querySelector("[data-results-count]");
  const empty = document.querySelector("[data-no-results]");
  function normalizeSearch(text) {
    return text.trim().replace(/\s+/g, " ").toLowerCase();
  }
  const projects = [...document.querySelectorAll("[data-project-grid] [data-project]")].map((card) => {
    const details = document.getElementById(card.dataset.project);
    const fields = [
      ...card.querySelectorAll("h3, p"),
      ...details.querySelectorAll("p, li, h4, figcaption"),
    ];
    const text = fields.map((field) => field.textContent).join(" ");
    return {card, text: normalizeSearch(text)};
  });
  let domain = "all";

  function filterProjects() {
    const query = normalizeSearch(input.value);
    let visible = 0;
    for (const {card, text} of projects) {
      card.hidden = (domain !== "all" && card.dataset.domain !== domain) || !text.includes(query);
      if (!card.hidden) visible++;
    }
    filters.forEach((button) => {
      const selected = button.dataset.filter === domain;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    count.textContent = visible + (visible === 1 ? " project shown" : " projects shown");
    empty.hidden = visible !== 0;
  }

  toolbar.hidden = false;
  filters.forEach((button) => button.addEventListener("click", () => {
    domain = button.dataset.filter;
    filterProjects();
  }));
  input.addEventListener("input", filterProjects);
  empty.querySelector("[data-clear-search]").addEventListener("click", () => {
    input.value = "";
    domain = "all";
    filterProjects();
    input.focus();
  });
  filterProjects();
})();
