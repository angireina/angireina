/* Cierre de los manuales interactivos: "Siguiente proyecto" y contacto.
   Toma nombre, color y orden de js/data.js, así que al mostrar u ocultar un proyecto se actualiza solo.
   En la página: <div class="reina cierre" data-cierre="slug"></div> */
(() => {
  "use strict";

  const footer = document.querySelector("[data-cierre]");
  const project = window.getProject(footer.dataset.cierre);
  if (!project) {
    window.location.replace(window.reinaRutas.galeria);
    return;
  }
  const next = window.getNext(project.slug);

  const menu = document.querySelector("#mm");
  const toggle = document.querySelector("#ham");
  if (menu && toggle) {
    toggle.setAttribute("aria-controls", menu.id);
    toggle.setAttribute("aria-haspopup", "dialog");
    const sync = () => toggle.setAttribute("aria-expanded", String(menu.open));
    new MutationObserver(sync).observe(menu, { attributes: true, attributeFilter: ["open"] });
    sync();
  }

  const icon = (paths) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;

  footer.style.setProperty("--marca", project.theme.bg);
  footer.style.setProperty("--volver-bg", project.theme.accentBtn);
  footer.style.setProperty("--volver-ink", project.theme.accentInk);
  footer.innerHTML = `
    <div class="cierre__proyectos">
      <div class="cierre__ancho">
        <a class="cierre__boton cierre__boton--volver" href="${window.reinaRutas.galeria}">
          ${icon('<path d="M20 12H5m6 6-6-6 6-6"/>')} Volver a la galería
        </a>
        <a class="project-next" href="${window.reinaRutas.proyecto(next.slug)}"
          data-theme="${next.theme.light ? "light" : "dark"}"
          style="--next-bg: ${next.theme.bg}; --next-ink: ${next.theme.ink}">
          <div>
            <p class="cierre__antetitulo">Siguiente proyecto</p>
            <h2 class="cierre__nombre">${next.name}</h2>
            <p class="cierre__rubro">${next.rubro}</p>
            <div class="cierre__chips">${next.categories.map((name) => `<span>${name}</span>`).join("")}</div>
          </div>
          <span class="cierre__flecha">${icon('<path d="M4 12h15m-6-6 6 6-6 6"/>')}</span>
        </a>
      </div>
    </div>
    <div class="cierre__contacto" id="contacto" role="region" aria-labelledby="cierre-titulo">
      <div class="cierre__ancho">
        <p class="cierre__firma">¿hacemos la tuya?</p>
        <div class="cierre__tarjeta">
          <h2 id="cierre-titulo">Hablemos</h2>
          <p class="cierre__mensaje">¿Tenés una marca que quiere verse mejor?</p>
          <div class="cierre__acciones">
            <a class="cierre__boton cierre__boton--lima" href="mailto:hola@angireina.com">
              ${icon('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>')} hola@angireina.com
            </a>
            <a class="cierre__boton" href="https://wa.me/5493417836449">
              ${icon('<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.4-3.3A7.5 7.5 0 1 1 20 11.5Z"/><path d="M9 11.5h7"/>')} +54 9 341 783-6449
            </a>
          </div>
        </div>
        <div class="cierre__tarjeta cierre__redes">
          <h3>Seguime</h3>
          <a class="cierre__boton" href="https://www.instagram.com/reinabyangi/">
            ${icon('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>')} @reinabyangi
          </a>
        </div>
        <p class="cierre__pie">Angi Reina · <img src="${window.reinaRutas.recurso("img/logos/reina.svg")}" alt="Reina" width="56" height="18"></p>
      </div>
    </div>
  `;

  // Mantener la selección de la galería también en el enlace de regreso.
  if (document.referrer) {
    const from = new URL(document.referrer);
    const category = from.searchParams.get("categoria");
    if (from.origin === location.origin && window.reinaRutas.leer(from).pagina === "galeria" && category) {
      const back = footer.querySelector(".cierre__boton--volver");
      const url = new URL(back.href);
      url.searchParams.set("categoria", category);
      back.href = url.href;
    }
  }

  // Si se llega con #contacto en la dirección, se ubica cuando la página ya tiene su alto final.
  window.addEventListener("load", () => {
    if (window.location.hash !== "#contacto") return;
    document.fonts.ready.then(() => window.requestAnimationFrame(() => {
      document.querySelector("#contacto").scrollIntoView({ behavior: "instant" });
    }));
  });
})();
