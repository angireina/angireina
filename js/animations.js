(() => {
  "use strict";

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const visualSelector = ".reveal, .script[data-draw], .glow-bg, .ph[data-src]";
  const initialized = new WeakSet();
  const activeGlows = new Set();
  const placeholderImages = new WeakMap();
  const transitionKey = "reina:page-transition";
  let glowFrame = 0;

  function updateGlows() {
    glowFrame = 0;
    const middle = window.innerHeight / 2;
    for (const glow of activeGlows) {
      const bounds = glow.getBoundingClientRect();
      const offset = (middle - bounds.top - bounds.height / 2) * .045;
      glow.style.setProperty("--glow-scroll", `${Math.max(-24, Math.min(24, offset))}px`);
    }
  }

  function scheduleGlows() {
    if (!motion.matches && activeGlows.size && !glowFrame) {
      glowFrame = window.requestAnimationFrame(updateGlows);
    }
  }

  const glowObserver = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      target.classList.toggle("glow-in-view", isIntersecting);
      if (isIntersecting) activeGlows.add(target);
      else activeGlows.delete(target);
    }
    scheduleGlows();
  });

  const revealObserver = new IntersectionObserver((entries) => {
    // Los elementos que entran a la vez aparecen uno tras otro (cascada suave).
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top
        || a.boundingClientRect.left - b.boundingClientRect.left);
    visible.forEach(({ target }, index) => {
      if (!target.style.getPropertyValue("--stagger-delay")) {
        target.style.setProperty("--d", `${Math.min(index, 5) * 65}ms`);
      }
      target.classList.add("is-visible");
      revealObserver.unobserve(target);
    });
  }, { threshold: .06, rootMargin: "0px 0px -3% 0px" });

  // Bloques que aparecen con suavidad al hacer scroll (sin tocar el HTML).
  const autoReveal = [
    ".gallery-header__inner > *",
    ".home-projects__header > *", ".home-about__grid > *",
    ".home-services .home-title", ".home-service",
    ".home-extras .home-title", ".home-extra",
    ".site-contact__card",
    ".gallery-project__info > *",
    ".project-hero__details", ".project-info__grid > *",
    ".project-comparison h2", ".project-compare", ".project-gallery__grid > *",
    ".project-links", ".project-next",
  ].join(", ");

  function markAutoReveal(root) {
    if (!root.querySelectorAll) return;
    const found = root.matches?.(autoReveal) ? [root] : [];
    found.push(...root.querySelectorAll(autoReveal));
    for (const element of found) {
      if (element.closest(".home-projects__track")) continue;
      element.classList.add("reveal");
    }
  }

  function initializeMotion(element) {
    if (initialized.has(element)) return;
    initialized.add(element);

    if (element.matches(".reveal")) {
      const group = element.parentElement?.closest("[data-stagger]");
      if (group) {
        const members = [...group.querySelectorAll(".reveal")].filter(
          (member) => member.parentElement.closest("[data-stagger]") === group,
        );
        const step = group.dataset.stagger === "" ? 60 : Number(group.dataset.stagger);
        element.style.setProperty("--stagger-delay", `${members.indexOf(element) * (Number.isFinite(step) ? Math.max(0, step) : 60)}ms`);
      }
    }

    if (element.matches(".script[data-draw]")) {
      if (element instanceof SVGElement) {
        element.classList.add("draw-text");
      } else {
        const text = document.createElement("span");
        text.className = "draw-text";
        text.append(...element.childNodes);
        element.append(text);
      }
    }

    if (element.matches(".reveal, .script[data-draw]")) revealObserver.observe(element);
    if (element.matches(".glow-bg")) glowObserver.observe(element);
  }

  function loadPlaceholder(element) {
    const source = element.dataset.src?.trim();
    const previous = placeholderImages.get(element);
    if (previous?.source === source) return;
    previous?.image.remove();
    element.classList.remove("has-image");
    placeholderImages.delete(element);
    if (!source) return;

    const image = document.createElement("img");
    image.className = "ph__image";
    image.loading = "lazy";
    image.decoding = "async";
    image.alt = element.dataset.alt ?? "";
    if (element.dataset.srcset) {
      image.sizes = "(max-width: 640px) 150px, 205px";
      image.srcset = element.dataset.srcset;
    }
    placeholderImages.set(element, { image, source });

    image.addEventListener("load", () => {
      if (placeholderImages.get(element)?.image === image) element.classList.add("has-image");
    }, { once: true });
    image.addEventListener("error", () => image.remove(), { once: true });
    image.src = source;
    element.append(image);
  }

  function setupVisuals(element) {
    if (element.matches(".ph")) loadPlaceholder(element);
    initializeMotion(element);
  }

  function observeVisuals() {
    document.documentElement.classList.add("motion-ready");
    markAutoReveal(document.body);
    document.querySelectorAll(visualSelector).forEach(setupVisuals);

    const observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === "attributes") {
          if (record.target.matches(".ph")) loadPlaceholder(record.target);
          continue;
        }

        for (const node of record.addedNodes) {
          if (!(node instanceof Element)) continue;
          markAutoReveal(node);
          if (node.matches(visualSelector)) setupVisuals(node);
          node.querySelectorAll(visualSelector).forEach(setupVisuals);
        }
        for (const node of record.removedNodes) {
          if (!(node instanceof Element) || node.isConnected) continue;
          for (const glow of activeGlows) {
            if (!node.contains(glow)) continue;
            activeGlows.delete(glow);
          }
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-src"] });
    window.addEventListener("scroll", scheduleGlows, { passive: true });
    window.addEventListener("resize", scheduleGlows);
    motion.addEventListener("change", scheduleGlows);
  }

  function route(url) {
    return window.reinaRutas.leer(url).pagina;
  }

  function nameProjectCover(transition, from, to) {
    if (!transition) return;
    // Si se navega muy rápido el navegador aborta la transición: no es un error real.
    transition.ready?.catch(() => {});
    transition.finished?.catch(() => {});
    transition.updateCallbackDone?.catch(() => {});
    if (motion.matches) {
      transition.skipTransition();
      return;
    }
    if (!from || !to) return;

    const pages = [new URL(from), new URL(to)];
    const project = pages.find((url) => route(url) === "proyecto");
    const slug = project && window.reinaRutas.leer(project).slug;
    if (!slug || !pages.some((url) => route(url) === "galeria")) return;

    const cover = document.querySelector(`[data-transition-cover="${CSS.escape(slug)}"]`);
    if (!cover) return;
    const previousName = cover.style.viewTransitionName;
    cover.style.viewTransitionName = `cover-${slug}`;
    const restore = () => { cover.style.viewTransitionName = previousName; };
    transition.finished.then(restore, restore);
  }

  function createOverlay(color) {
    const panel = document.createElement("div");
    panel.className = "page-transition";
    panel.setAttribute("aria-hidden", "true");
    panel.style.setProperty("--page-transition-color", color);
    document.body.append(panel);
    return panel;
  }

  function initPageTransitions() {
    let leaving = false;
    let exit;
    const root = document.documentElement;
    const arriving = root.classList.contains("is-arriving");

    window.addEventListener("pageswap", (event) => {
      // Con nuestra cortina propia, la transición nativa sólo añade un parpadeo.
      if (leaving) {
        event.viewTransition?.ready?.catch(() => {});
        event.viewTransition?.finished?.catch(() => {});
        event.viewTransition?.skipTransition();
        return;
      }
      nameProjectCover(event.viewTransition, window.location.href, event.activation?.entry?.url);
    });
    window.addEventListener("pagereveal", (event) => {
      if (root.classList.contains("is-arriving")) {
        event.viewTransition?.ready.catch(() => {});
        event.viewTransition?.skipTransition();
        return;
      }
      nameProjectCover(event.viewTransition, window.navigation?.activation?.from?.url, window.location.href);
    });

    // El fundido de llegada es CSS y se completa incluso si falla un script.
    if (arriving) setTimeout(() => root.classList.remove("is-arriving"), 850);

    document.addEventListener("click", async (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey
        || event.shiftKey || event.altKey || motion.matches || !Element.prototype.animate) return;

      const link = event.target.closest("a[href]");
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href);
      if (url.origin !== window.location.origin || url.protocol !== window.location.protocol) return;

      const gallery = link.dataset.transition === "gallery" && route(url) === "galeria";
      const project = Boolean(link.closest(".gallery-project")) && route(url) === "proyecto";
      const homeCard = !project && route(url) === "proyecto" && Boolean(link.closest(".home-project-card"));
      const nextCard = route(url) === "proyecto" && Boolean(link.closest(".project-next"));
      if ((!gallery && !project && !homeCard && !nextCard) || url.href === window.location.href) return;

      event.preventDefault();
      if (leaving) return;
      leaving = true;

      // Pedir el destino mientras se expande la tarjeta.
      if (!navigator.connection?.saveData) {
        const hint = document.createElement("link");
        hint.rel = "prefetch";
        hint.href = url.href;
        document.head.append(hint);
      }

      // Origen de la animación: el botón/tarjeta pulsado (galería) o la portada del proyecto.
      let source = project
        ? link.closest(".gallery-project")?.querySelector(".gallery-media__main") || link
        : link.querySelector(".home-project-card__media") || link.closest(".home-project-card") || link;
      // En móvil la portada puede haber quedado fuera de pantalla al pulsar «Ver proyecto».
      let bounds = source.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= innerHeight) {
        source = link;
        bounds = link.getBoundingClientRect();
      }
      const sourceStyle = window.getComputedStyle(source);
      const slug = window.reinaRutas.leer(url).slug;
      const color = window.getProject?.(slug)?.theme.hero || "#4B2479";
      const panel = createOverlay(color);
      const radius = sourceStyle.borderRadius || "26px";
      const start = `translate(${bounds.left}px, ${bounds.top}px) scale(${bounds.width / panel.offsetWidth}, ${bounds.height / panel.offsetHeight})`;
      const frames = [
        { transform: start, borderRadius: radius, opacity: 0 },
        { opacity: 1, offset: .18 },
        { transform: "none", borderRadius: "0px", opacity: 1 },
      ];

      const duration = project || homeCard ? 480 : 420;
      const easing = "cubic-bezier(.55, .02, .22, 1)";
      exit = document.querySelector("main")?.animate(
        [{ opacity: 1, transform: "none" }, { opacity: .55, transform: "translateY(-18px) scale(.985)" }],
        { duration, easing, fill: "forwards" },
      );
      const animation = panel.animate(frames, { duration, easing, fill: "forwards" });
      try {
        await animation.finished;
      } catch {
        exit?.cancel();
        panel.remove();
        leaving = false;
        return;
      }
      try {
        const background = window.getComputedStyle(panel).backgroundColor;
        window.sessionStorage.setItem(transitionKey, JSON.stringify({ url: url.href, color: background, time: Date.now() }));
      } catch {
        // La navegación también funciona sin almacenamiento de sesión.
      }
      window.location.assign(url.href);
    });

    window.addEventListener("pageshow", (event) => {
      if (!event.persisted) return;
      leaving = false;
      root.classList.remove("is-arriving");
      document.querySelectorAll(".page-transition").forEach((panel) => panel.remove());
      exit?.cancel();
    });
  }

  function init() {
    if (!document.querySelector("[data-cierre]")) observeVisuals();
    initPageTransitions();
  }

  if (document.body) init();
  else document.addEventListener("DOMContentLoaded", init, { once: true });
})();
