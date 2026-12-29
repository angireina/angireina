(() => {
  "use strict";

  const projects = window.PROJECTS;
  const list = document.querySelector(".gallery-projects");
  const template = document.querySelector("#gallery-project-template");
  const filters = document.querySelectorAll(".gallery-filters [data-filter]");
  const count = document.querySelector(".gallery-count");
  const progress = document.querySelector(".gallery-progress");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function formatNumber(number) {
    return String(number).padStart(2, "0");
  }

  function makeProject(project, position) {
    const entry = template.content.firstElementChild.cloneNode(true);
    const section = entry.querySelector(".gallery-project");
    const cover = entry.querySelector(".gallery-media__main");
    const placeholder = entry.querySelector(".gallery-media__placeholder");
    const logo = entry.querySelector(".gallery-media__logo");
    const tag = entry.querySelector(".gallery-media__tag");
    const secondary = entry.querySelector(".gallery-media__secondary");
    const title = entry.querySelector("h2");
    const chips = entry.querySelector(".gallery-project__chips");
    const detailLink = entry.querySelector(".gallery-project__link");
    const wordmarks = entry.querySelectorAll(".gallery-project__wordmark");
    const wordmark = entry.querySelector(".gallery-project__background");
    const url = window.reinaRutas.proyecto(project.slug);
    const reversed = position % 2 === 1;
    const isClient = project.type === "client";

    entry.id = project.slug;
    section.dataset.theme = project.theme.light ? "light" : "dark";
    section.style.setProperty("--project-bg", project.theme.bg);
    section.style.setProperty("--project-ink", project.theme.ink);
    section.style.setProperty("--project-accent", project.theme.accentBtn);
    section.style.setProperty("--project-accent-ink", project.theme.accentInk);
    section.classList.toggle("gallery-project--reversed", reversed);
    section.classList.toggle("gallery-project--secondary-left", project.slug === "mira" || project.slug === "kaelum");

    title.id = `gallery-title-${project.slug}`;
    title.textContent = project.name;
    section.setAttribute("aria-labelledby", title.id);
    entry.querySelector(".gallery-project__industry").textContent = project.rubro;
    entry.querySelector(".gallery-project__service").textContent = project.servicioLargo;
    for (const text of wordmarks) text.textContent = project.name;

    cover.href = url;
    cover.dataset.transitionCover = project.slug;
    cover.setAttribute("aria-label", `Ver proyecto: ${project.name}`);
    detailLink.href = url;
    detailLink.setAttribute("aria-label", `Ver proyecto: ${project.name}`);

    tag.classList.add(isClient ? "tag--client" : "tag--personal");
    tag.textContent = isClient ? "Cliente real" : "Proyecto personal";
    if (project.logo) {
      logo.append(window.brandLogo(project.logo, "lazy"));
      placeholder.remove();
    } else {
      if (project.coverAlt) window.setProjectCover(placeholder, project);
      else placeholder.querySelector("span").textContent = project.cover;
      logo.remove();
    }

    if (project.secondary) {
      if (project.secondary.srcset) {
        secondary.dataset.srcset = project.secondary.srcset.split(", ")
          .map(item => {
            const [ruta, ancho] = item.split(" ");
            return window.reinaRutas.recurso(ruta) + " " + ancho;
          }).join(", ");
      }
      secondary.dataset.src = window.reinaRutas.recurso(project.secondary.src);
      secondary.dataset.alt = project.secondary.alt;
    }
    else secondary.remove();

    for (const category of project.categories) {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.textContent = category;
      chips.append(chip);
    }

    return { project, entry, section, wordmark, direction: reversed ? -1 : 1 };
  }

  const entries = projects.map(makeProject);
  list.replaceChildren(...entries.map(({ entry }) => entry));

  function applyFilter(category) {
    for (const button of filters) {
      const active = button.dataset.filter === category;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    }

    const selected = entries.filter(({ project }) => !category || project.categories.includes(category));
    const visible = selected.length;
    for (const item of entries) {
      const { entry } = item;
      const index = selected.indexOf(item);
      const matches = index !== -1;
      entry.classList.toggle("is-filtered", !matches);
      entry.inert = !matches;
      if (!matches) continue;
      entry.querySelector(".gallery-project__number > span").textContent = formatNumber(index + 1);
      entry.querySelector(".gallery-project__number > small").textContent = "/" + formatNumber(visible);
    }

    count.textContent = visible === 1 ? "1 proyecto" : visible + " proyectos";
    scheduleFrame();
  }

  // El filtro queda en la dirección al compartir o volver del detalle.
  function restoreFilter() {
    const value = new URL(location.href).searchParams.get("categoria");
    applyFilter([...filters].some(button => button.dataset.filter === value) ? value : "");
  }

  for (const filter of filters) filter.addEventListener("click", () => {
    if (filter.getAttribute("aria-pressed") === "true") return;
    const category = filter.dataset.filter;
    const url = new URL(location.href);
    if (category) url.searchParams.set("categoria", category);
    else url.searchParams.delete("categoria");
    url.hash = "";
    history.replaceState(history.state, "", url);
    applyFilter(category);
    if (motion.matches || !count.animate) return;
    const first = list.querySelector(".gallery-entry:not(.is-filtered) .gallery-project");
    first?.animate([
      { opacity: .5, translate: "0 24px" },
      { opacity: 1, translate: "0 0" },
    ], { duration: 540, easing: "cubic-bezier(.2,.85,.2,1)" });
    count.animate([{ opacity: .2, translate: "0 6px" }, { opacity: 1, translate: "0 0" }],
      { duration: 360, easing: "ease-out" });
  });
  window.addEventListener("popstate", restoreFilter);

  const bySection = new Map(entries.map((entry) => [entry.section, entry]));
  const visibleSections = new Set();
  let frame = 0;

  function renderFrame() {
    frame = 0;
    const page = document.documentElement;
    const viewportHeight = page.clientHeight;
    const scrollable = page.scrollHeight - viewportHeight;
    const fraction = scrollable > 0 ? window.scrollY / scrollable : 0;
    progress.style.setProperty("--gallery-progress", String(Math.min(1, Math.max(0, fraction))));

    if (motion.matches) return;

    for (const { entry, section, wordmark, direction } of visibleSections) {
      if (entry.inert) continue;
      const bounds = section.getBoundingClientRect();
      const distance = viewportHeight / 2 - bounds.top - bounds.height / 2;
      const offset = Math.max(-115, Math.min(115, distance * .21)) * direction;
      wordmark.style.setProperty("--gallery-wordmark-offset", `${offset}px`);
    }
  }

  function scheduleFrame() {
    if (!frame) frame = window.requestAnimationFrame(renderFrame);
  }

  restoreFilter();

  const observer = new IntersectionObserver((changes) => {
    for (const { target, isIntersecting } of changes) {
      const entry = bySection.get(target);
      if (isIntersecting) visibleSections.add(entry);
      else visibleSections.delete(entry);
    }
    scheduleFrame();
  });
  for (const { section } of entries) observer.observe(section);

  const resize = new ResizeObserver(scheduleFrame);
  resize.observe(document.body);
  window.addEventListener("resize", scheduleFrame);
  window.addEventListener("scroll", scheduleFrame, { passive: true });
  motion.addEventListener("change", scheduleFrame);
  scheduleFrame();
})();
