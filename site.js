function el(tag, props, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

const work = document.getElementById("work");
if (work) {
  for (const category of new Set(PROJECTS.map(p => p.category))) {
    const grid = el("div", { className: "grid" });
    for (const p of PROJECTS.filter(x => x.category === category)) {
      grid.append(el("a", { className: "card", href: "project.html?id=" + encodeURIComponent(p.id) },
        el("img", { src: p.cover, alt: p.title, loading: "lazy" }),
        el("h3", {}, p.title),
        el("p", {}, p.location || p.facts[0])));
    }
    work.append(el("h2", {}, category), grid);
  }
}

const view = document.getElementById("project");
if (view) {
  const id = new URLSearchParams(location.search).get("id");
  const i = PROJECTS.findIndex(x => x.id === id);
  const p = PROJECTS[i];
  if (!p) {
    view.append(el("p", {}, "Project not found. ", el("a", { href: "index.html" }, "See all work")));
  } else {
    document.title = p.title + " — Anjali Tiwari";
    view.append(
      el("h1", {}, p.title),
      el("p", { className: "meta" }, [p.location, ...p.facts].filter(Boolean).join(" · ")));
    if (p.description) view.append(el("p", { className: "lead" }, p.description));
    if (p.role) view.append(el("h2", {}, "Responsibility"), el("ul", {}, ...p.role.map(r => el("li", {}, r))));
    view.append(...p.pages.map((src, n) =>
      el("a", { href: src, className: "sheet", title: "Open full size" },
        el("img", { src, alt: p.title + ", sheet " + (n + 1), loading: "lazy" }))));
    const next = PROJECTS[(i + 1) % PROJECTS.length];
    view.append(el("p", {}, el("a", { href: "project.html?id=" + next.id }, "Next: " + next.title + " →")));
  }
}
