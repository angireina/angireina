/* Dinamismo con el cursor (sólo ratón/trackpad y sin "reducir movimiento"):
   1. Una luz suave y difusa que sigue al cursor, solo en el hero y el encabezado de Proyectos.
   2. Un brillo que sigue al cursor dentro de las tarjetas del hero.
   3. Botones redondos e importantes que se acercan levemente al cursor (efecto imán). */
(() => {
  "use strict";

  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const wide = window.matchMedia("(min-width: 1025px)");
  const enabled = () => fine.matches && wide.matches && !motion.matches;

  const root = document.documentElement;
  // Sin efectos de cursor en tamaños de móvil y tablet.
  const syncSize = () => {
    root.classList.toggle("has-cursor-fx", enabled());
    if (!enabled()) {
      root.classList.remove("has-cursor-glow");
      document.querySelectorAll('[style*="translate:"]').forEach((el) => { el.style.translate = ""; });
    }
  };
  wide.addEventListener("change", syncSize);
  motion.addEventListener("change", syncSize);
  fine.addEventListener("change", syncSize);
  syncSize();

  /* 1. Luz que sigue al cursor, en una capa detrás del contenido. */
  const hostSelector = ".home-hero, .gallery-header";
  const layers = new Map();
  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let x = targetX;
  let y = targetY;
  let frame = 0;

  const visible = new Set();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    requestGlow();
  });

  function addLayer(host) {
    if (layers.has(host)) return;
    if (window.getComputedStyle(host).position === "static") host.style.position = "relative";
    host.classList.add("cursor-glow-host");
    const layer = document.createElement("span");
    layer.className = "cursor-glow-layer";
    layer.setAttribute("aria-hidden", "true");
    const glow = document.createElement("span");
    glow.className = "cursor-glow";
    layer.append(glow);
    host.append(layer);
    layers.set(host, glow);
    observer.observe(host);
  }

  function moveGlow() {
    if (!enabled() || !visible.size) { frame = 0; return; }
    x += (targetX - x) * .14;
    y += (targetY - y) * .14;
    const boxes = [...layers].map(([host, glow]) => [host, glow, glow.parentElement.getBoundingClientRect()]);
    for (const [host, glow, box] of boxes) {
      if (!host.isConnected) layers.delete(host);
      else glow.style.transform = `translate3d(${x - box.left}px, ${y - box.top}px, 0)`;
    }
    frame = Math.abs(targetX - x) + Math.abs(targetY - y) > .3
      ? window.requestAnimationFrame(moveGlow)
      : 0;
  }

  function requestGlow() {
    if (enabled() && visible.size && !frame) frame = window.requestAnimationFrame(moveGlow);
  }

  window.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || !enabled()) return;
    targetX = event.clientX;
    targetY = event.clientY;
    root.classList.add("has-cursor-glow");
    requestGlow();
  }, { passive: true });
  window.addEventListener("scroll", requestGlow, { passive: true });

  document.addEventListener("pointerleave", () => root.classList.remove("has-cursor-glow"));
  window.addEventListener("blur", () => root.classList.remove("has-cursor-glow"));

  /* 2. Brillo dentro de las tarjetas del hero */
  const spotSelector = ".home-hero .card-glass";

  function addSpot(element) {
    if (element.querySelector(":scope > .spot")) return;
    if (window.getComputedStyle(element).position === "static") element.style.position = "relative";
    const spot = document.createElement("span");
    spot.className = "spot";
    spot.setAttribute("aria-hidden", "true");
    element.append(spot);
  }

  function scan(rootNode) {
    if (!rootNode.querySelectorAll) return;
    if (rootNode.matches?.(hostSelector)) addLayer(rootNode);
    rootNode.querySelectorAll(hostSelector).forEach(addLayer);
    if (rootNode.matches?.(spotSelector)) addSpot(rootNode);
    rootNode.querySelectorAll(spotSelector).forEach(addSpot);
  }

  scan(document.body);

  document.addEventListener("pointermove", (event) => {
    const host = event.target.closest?.(spotSelector);
    if (!host || !enabled()) return;
    const bounds = host.getBoundingClientRect();
    host.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
    host.style.setProperty("--my", `${event.clientY - bounds.top}px`);
  }, { passive: true });

  /* 3. Efecto imán en botones */
  const magnetSelector = ".btn-circle, .home-hero__actions .btn, .site-contact .btn, .project-links .btn";

  document.addEventListener("pointermove", (event) => {
    const button = event.target.closest?.(magnetSelector);
    if (!button || !enabled()) return;
    const bounds = button.getBoundingClientRect();
    const dx = (event.clientX - (bounds.left + bounds.width / 2)) / bounds.width;
    const dy = (event.clientY - (bounds.top + bounds.height / 2)) / bounds.height;
    button.style.translate = `${dx * 8}px ${dy * 6}px`;
  }, { passive: true });

  document.addEventListener("pointerout", (event) => {
    const button = event.target.closest?.(magnetSelector);
    if (button && !button.contains(event.relatedTarget)) button.style.translate = "";
  });
})();
