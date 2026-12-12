(() => {
  const $ = (s) => document.querySelector(s);
  const menu = $(".menu"),
    nav = $("#nav");
  function toggle(open) {
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  }
  menu.onclick = () => toggle(!nav.classList.contains("open"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") toggle(false);
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("header")) toggle(false);
  });
  const viewer = $("#viewer");
  document.querySelectorAll("[data-zoom]").forEach(
    (b) =>
      (b.onclick = () => {
        viewer.querySelector("img").src = b.dataset.zoom;
        viewer.showModal();
      }),
  );
  viewer.onclick = (e) => {
    if (!e.target.matches("img")) viewer.close();
  };
  const notice = $(".notice");
  document.querySelectorAll("[data-copy]").forEach(
    (b) =>
      (b.onclick = async () => {
        const s = b.dataset.copy || location.href;
        try {
          await navigator.clipboard.writeText(s);
          notice.textContent = b.dataset.copy ? "Email copied" : "Link copied";
          setTimeout(() => (notice.textContent = ""), 2200);
        } catch {
          window.prompt("Copy this text", s);
        }
      }),
  );
  const filters = $(".filters");
  if (filters) {
    const items = [...document.querySelectorAll("[data-item]")];
    const update = () => {
      let count = 0;
      for (const card of items) {
        card.hidden = !!(
          (filters.elements.category.value &&
            filters.elements.category.value !== card.dataset.category) ||
          (filters.elements.tool?.value &&
            !JSON.parse(card.dataset.tools).includes(
              filters.elements.tool.value,
            )) ||
          !card.textContent
            .toLowerCase()
            .includes(filters.elements.q.value.trim().toLowerCase())
        );
        if (!card.hidden) count++;
      }
      $(".empty").hidden = count > 0;
    };
    filters.oninput = filters.onchange = update;
    filters.onsubmit = (e) => {
      e.preventDefault();
      update();
    };
    $(".reset").onclick = () => {
      filters.reset();
      update();
    };
    update();
  }
  document
    .querySelectorAll("[data-print]")
    .forEach((b) => (b.onclick = () => window.print()));
})();
