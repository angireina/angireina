(() => {
  "use strict";

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");

  function renderProjects(track, template, projects) {
    const gallery = track.querySelector(".home-project-card--gallery");
    const cards = projects.map((project) => {
      const card = template.content.firstElementChild.cloneNode(true);
      const link = card.querySelector("a");
      const media = card.querySelector(".home-project-card__media");
      const cover = card.querySelector(".home-project-card__cover");
      const logo = card.querySelector(".home-project-card__logo");
      const title = card.querySelector("h3");
      const tag = card.querySelector(".home-project-card__tag");
      const chips = card.querySelector(".home-project-card__chips");
      const isClient = project.type === "client";

      card.dataset.project = project.slug;
      card.classList.toggle("has-logo", Boolean(project.logo));
      link.href = window.reinaRutas.proyecto(project.slug);
      title.id = `home-project-${project.slug}`;
      title.textContent = project.name;
      link.setAttribute("aria-labelledby", title.id);
      media.style.setProperty("--project-bg", project.theme.bg);
      media.style.setProperty("--project-ink", project.theme.ink);
      media.style.setProperty("--project-accent", project.theme.accentBtn);

      if (project.logo) {
        logo.append(window.brandLogo(project.logo, "lazy"));
        cover.remove();
      } else {
        if (project.coverAlt) window.setProjectCover(cover, project);
        else cover.querySelector("span").textContent = project.cover;
        logo.remove();
      }

      if (project.coverHover) {
        const alternate = cover.cloneNode(true);
        alternate.classList.add("home-project-card__cover--hover");
        alternate.setAttribute("aria-hidden", "true");
        alternate.querySelector("span").textContent = project.coverHover;
        tag.before(alternate);
      }

      if (project.mockupInicio) {
        const mockup = document.createElement("img");
        mockup.className = "home-project-card__mockup";
        mockup.dataset.src = window.reinaRutas.recurso(project.mockupInicio);
        if (project.mockupSize) [mockup.width, mockup.height] = project.mockupSize;
        if (project.mockupChico) {
          mockup.sizes = "(min-width: 1025px) min(31vw, 420px), (min-width: 768px) 300px, 78vw";
          mockup.dataset.srcset = window.reinaRutas.recurso(project.mockupChico) + " 480w, " + mockup.dataset.src + " 800w";
        }
        mockup.fetchPriority = "low";
        mockup.alt = "";
        mockup.decoding = "async";
        tag.before(mockup);
      }

      tag.classList.add(isClient ? "tag--client" : "tag--personal");
      tag.textContent = isClient ? "Cliente real" : "Proyecto personal";
      card.querySelector(".home-project-card__body p").textContent = project.rubro;
      for (const category of project.categories) {
        const chip = document.createElement("span");
        chip.className = "chip";
        chip.textContent = category;
        chips.append(chip);
      }

      return card;
    });

    track.replaceChildren(...cards, gallery);
  }

  // Sin mouse (celular y tablet): cuando la tarjeta queda entera a la vista se lee
  // primero el logo y, tras una pausa, aparece el mockup. Al salir vuelve el logo.
  function initTouchPreview(track) {
    // En escritorio el mockup solo se ve al pasar el mouse o enfocar la tarjeta.
    // En táctiles se anticipa la descarga para la vista previa automática.
    function cargarVista(target) {
      if (!target || target.hasAttribute("src")) return;
      previews.unobserve(target);
      if (target.dataset.srcset) target.srcset = target.dataset.srcset;
      target.src = target.dataset.src;
    }
    const previews = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) cargarVista(target);
      }
    }, { rootMargin: mouse.matches ? "0px" : "240px", scrollMargin: "0px 160px" });
    track.querySelectorAll(".home-project-card__mockup").forEach((img) => previews.observe(img));
    for (const evento of ["focusin", "pointerover"]) {
      track.addEventListener(evento, (event) => {
        cargarVista(event.target.closest(".home-project-card")?.querySelector(".home-project-card__mockup"));
      });
    }

    // La entrada usa translate para que el hover siga teniendo su propio transform.
    const entrance = new IntersectionObserver((entries, observer) => {
      let order = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (motion.matches || !target.animate || target.matches(":focus-within")) continue;
        target.animate([
          { opacity: 0, translate: "0 30px" },
          { opacity: 1, translate: "0 0" },
        ], {
          duration: 760, delay: order++ * 75,
          easing: "cubic-bezier(.19, 1, .28, 1)", fill: "backwards",
        });
      }
    }, { threshold: .01 });
    for (const card of track.children) entrance.observe(card);

    const timers = new Map();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, intersectionRatio } of entries) {
        const card = target.closest(".home-project-card");
        window.clearTimeout(timers.get(card));
        if (motion.matches || mouse.matches || intersectionRatio < .9) card.classList.remove("is-previewing");
        else timers.set(card, window.setTimeout(() => card.classList.add("is-previewing"), 900));
      }
    }, { threshold: .9 });

    for (const media of track.querySelectorAll(".home-project-card__media")) observer.observe(media);
  }

  function initControls(viewport, track) {
    const controls = document.querySelector(".home-projects__controls");
    const [prev, next] = controls.querySelectorAll("button");
    let inicial = true;
    function sync() {
      const max = viewport.scrollWidth - viewport.clientWidth;
      const left = viewport.scrollLeft;
      // El primer cálculo de layout puede conservar el anclaje a la tarjeta
      // de galería. Corregirlo solo una vez y después de medir el carrusel.
      if (inicial && left > 1) viewport.scrollLeft = 0;
      const posicion = inicial ? 0 : left;
      inicial = false;
      controls.hidden = max <= 1;
      viewport.tabIndex = max > 1 ? 0 : -1;
      prev.disabled = posicion <= 1;
      next.disabled = posicion >= max - 1;
    }
    function advance(direction) {
      if (track.children.length < 2) return;
      const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
      viewport.scrollBy({ left: direction * step, behavior: motion.matches ? "instant" : "smooth" });
    }
    prev.addEventListener("click", () => advance(-1));
    next.addEventListener("click", () => advance(1));
    viewport.addEventListener("keydown", (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.target !== viewport) return;
      if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      advance(event.key === "ArrowRight" ? 1 : -1);
    });
    viewport.addEventListener("scroll", sync, { passive: true });
    new ResizeObserver(sync).observe(viewport);
  }

  function initDrag(viewport) {
    // En móvil y tablet el dedo desplaza de forma nativa; con mouse
    // o trackpad en pantallas angostas, también se puede arrastrar de lado.
    let drag = null;
    let dragged = false;
    viewport.addEventListener("pointerdown", (event) => {
      dragged = false;
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      drag = { x: event.clientX, left: viewport.scrollLeft };
    });
    window.addEventListener("pointermove", (event) => {
      if (!drag) return;
      const delta = drag.x - event.clientX;
      if (!dragged && Math.abs(delta) < 6) return;
      dragged = true;
      viewport.classList.add("is-dragging");
      viewport.scrollLeft = drag.left + delta;
    });
    function stopDrag() {
      drag = null;
      viewport.classList.remove("is-dragging");
    }
    window.addEventListener("pointerup", stopDrag);
    window.addEventListener("pointercancel", stopDrag);
    window.addEventListener("blur", stopDrag);
    viewport.addEventListener("dragstart", (event) => event.preventDefault());
    // Soltar después de arrastrar no debe abrir el proyecto.
    viewport.addEventListener("click", (event) => {
      if (!dragged || !event.detail) return;
      event.preventDefault();
      event.stopPropagation();
      dragged = false;
    }, true);

  }

  function initMarquee(track) {
    let visible = false;
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      track.style.animationPlayState = visible ? "running" : "paused";
      reset();
    }).observe(track.parentElement);
    let animation;
    let previousScroll = window.scrollY;
    let previousTime = 0;
    let rate = 1;
    let frame = 0;

    function update(time) {
      frame = 0;
      if (!animation) return;

      const elapsed = previousTime ? Math.max(1, time - previousTime) : 16.7;
      const scrollY = window.scrollY;
      const speed = Math.abs(scrollY - previousScroll) / elapsed;
      const target = 1 + Math.min(.85, speed * .6);
      const smoothing = 1 - Math.pow(target > rate ? .55 : .86, elapsed / 16.7);

      rate += (target - rate) * smoothing;
      previousTime = time;
      previousScroll = scrollY;

      if (Math.abs(rate - 1) < .005 && target === 1) {
        rate = 1;
        previousTime = 0;
      } else {
        frame = window.requestAnimationFrame(update);
      }
      animation.updatePlaybackRate(rate);
    }

    function reset() {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
      previousScroll = window.scrollY;
      rate = 1;
      animation = !visible || motion.matches
        ? null
        : track.getAnimations().find((item) => item.animationName === "home-marquee");
      animation?.updatePlaybackRate(1);
    }

    window.addEventListener("scroll", () => {
      if (animation && !frame) frame = window.requestAnimationFrame(update);
    }, { passive: true });
    motion.addEventListener("change", reset);
    reset();
  }

  const servicio = new URLSearchParams(location.search).get("servicio");
  for (const toggle of document.querySelectorAll(".home-service__toggle")) {
    if (servicio && toggle.id === "service-" + servicio + "-button") {
      toggle.setAttribute("aria-expanded", "true");
    }
    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
    });
  }

  const section = document.querySelector(".home-projects");
  if (section && Array.isArray(window.PROJECTS)) {
    const track = section.querySelector(".home-projects__track");
    const template = document.querySelector("#home-project-card-template");
    renderProjects(track, template, window.PROJECTS.filter((project) => project.enInicio));
    const projectsViewport = section.querySelector(".home-projects__viewport");
    initControls(projectsViewport, track);
    initTouchPreview(track);
    initDrag(projectsViewport);
  }

  const marquee = document.querySelector(".home-marquee__track");
  if (marquee) initMarquee(marquee);
})();
