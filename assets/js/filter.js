// Progressive enhancement: without JS every section is shown and the
// filter links simply jump to the section.
(() => {
  const links = document.querySelectorAll("[data-filter]");
  const sections = document.querySelectorAll("[data-section]");
  if (!links.length) return;

  const apply = (name) => {
    const known = [...sections].some((s) => s.dataset.section === name);
    const active = known ? name : "all";
    sections.forEach((s) => { s.hidden = active !== "all" && s.dataset.section !== active; });
    links.forEach((l) => l.setAttribute("aria-current", String(l.dataset.filter === active)));
  };

  links.forEach((l) => l.addEventListener("click", (e) => {
    e.preventDefault();
    const f = l.dataset.filter;
    history.replaceState(null, "", f === "all" ? location.pathname : "#" + f);
    apply(f);
  }));

  apply(location.hash.slice(1));
})();
