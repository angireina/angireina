(() => {
  "use strict";

  const rutas = window.reinaRutas;
  const logo = rutas.recurso("img/logos/reina.svg");

  const links = [
    { key: "projects", label: "Proyectos", href: rutas.galeria },
    { key: "about", label: "Sobre mí", href: rutas.sobreMi },
    { key: "services", label: "Servicios", href: `${rutas.inicio}#servicios` },
    { key: "contact", label: "Contacto", href: "#contacto" },
  ];

  const icons = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    chat: '<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.4-3.3A7.5 7.5 0 1 1 20 11.5Z"/><path d="M9 11.5h7"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  };

  function icon(name) {
    return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="2" stroke-linecap="round"
      stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[name]}</svg>`;
  }

  function menuLinks(mobile = false) {
    return links.map(({ key, label, href }, position) => `
      <li${mobile ? ` style="--menu-index: ${position}"` : ""}><a class="site-nav__link${mobile ? " card-glass" : ""}" data-nav-link="${key}" href="${href}">${label}</a></li>
    `).join("");
  }

  function mountLayout() {
    if (document.querySelector(".site-nav")) return;

    const main = document.querySelector("main");
    main.id = "contenido";
    main.tabIndex = -1;
    document.body.insertAdjacentHTML("afterbegin", `
      <a class="skip-link" href="#contenido">Saltar al contenido</a>
      <nav class="site-nav" aria-label="Navegación principal">
        <a class="site-nav__brand" href="${rutas.inicio}" aria-label="Reina, inicio"><img src="${logo}" alt="" width="96" height="31"></a>
        <ul class="site-nav__links">${menuLinks()}</ul>
        <button class="btn-circle site-nav__toggle" type="button"
          aria-label="Abrir menú" aria-expanded="false" aria-controls="mobile-menu">
          ${icon("menu")}
        </button>
      </nav>
      <dialog class="mobile-menu" id="mobile-menu" aria-label="Menú de navegación">
        <div class="mobile-menu__header">
          <a class="site-nav__brand" href="${rutas.inicio}" aria-label="Reina, inicio"><img src="${logo}" alt="" width="96" height="31"></a>
          <button class="btn-circle mobile-menu__close" type="button" aria-label="Cerrar menú" autofocus>
            ${icon("close")}
          </button>
        </div>
        <nav aria-label="Navegación principal">
          <ul class="mobile-menu__links">${menuLinks(true)}</ul>
        </nav>
      </dialog>
    `);

    const contact = `
      <section class="section theme-purple site-contact" id="contacto"
        data-theme="dark" aria-labelledby="contact-title">
        <div class="container site-contact__inner">
          <p class="script site-contact__script" data-draw>¿hacemos la tuya?</p>
          <div class="card-glass site-contact__card">
            <h2 class="display site-contact__title" id="contact-title">Hablemos</h2>
            <p class="site-contact__message">¿Tenés una marca que quiere verse mejor?</p>
            <div class="site-contact__actions">
              <a class="btn btn--lime" href="mailto:hola@angireina.com">
                ${icon("mail")} hola@angireina.com
              </a>
              <a class="btn btn--ghost" href="https://wa.me/5493417836449">
                ${icon("chat")} +54 9 341 783-6449
              </a>
            </div>
          </div>
          <div class="card-glass site-contact__card site-contact__social">
            <h3 class="display">Seguime</h3>
            <a class="btn btn--ghost" href="https://www.instagram.com/reinabyangi/">
              ${icon("instagram")} @reinabyangi
            </a>
          </div>
        </div>
      </section>
      <footer class="site-footer" data-theme="dark">Angi Reina · <img src="${logo}" alt="Reina" width="56" height="18"></footer>
    `;

    let firstTrailingScript = document.body.lastElementChild;
    while (firstTrailingScript?.matches("script") && firstTrailingScript.previousElementSibling?.matches("script")) {
      firstTrailingScript = firstTrailingScript.previousElementSibling;
    }
    if (firstTrailingScript?.matches("script")) {
      firstTrailingScript.insertAdjacentHTML("beforebegin", contact);
    } else {
      document.body.insertAdjacentHTML("beforeend", contact);
    }

    const nav = document.querySelector(".site-nav");
    const menu = document.querySelector(".mobile-menu");
    initMobileMenu(nav, menu);
    // Señal local para una futura integración de analítica. No incluye datos personales.
    document.querySelector("#contacto")?.addEventListener("click", (event) => {
      const enlace = event.target.closest("a");
      if (!enlace) return;
      const canal = enlace.protocol === "mailto:" ? "email" : enlace.hostname === "wa.me" ? "whatsapp" : null;
      if (canal) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "clic_contacto", canal });
      }
    });
    updateActiveLinks();
    window.addEventListener("hashchange", updateActiveLinks);
    // Medir después de que el navegador calcule el tamaño de la navegación.
    const navSize = new ResizeObserver(() => {
      navSize.disconnect();
      observeNavTheme(nav);
    });
    navSize.observe(nav);
  }

  function updateActiveLinks() {
    const page = rutas.leer(window.location.href).pagina;
    const hash = window.location.hash;
    let active;

    if (hash === "#contacto") {
      active = "contact";
    } else if (page === "inicio" && hash === "#servicios") {
      active = "services";
    } else if (page === "galeria" || page === "proyecto") {
      active = "projects";
    } else if (page === "sobre-mi") {
      active = "about";
    }

    document.querySelectorAll(".site-nav [data-nav-link], .mobile-menu [data-nav-link]").forEach((link) => {
      if (link.dataset.navLink === active) {
        const onLinkedPage = page !== "proyecto" && active !== "services" && active !== "contact";
        link.setAttribute("aria-current", onLinkedPage ? "page" : "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    document.querySelectorAll(".site-nav__brand").forEach((brand) => {
      if (page === "inicio" && !active) {
        brand.setAttribute("aria-current", "page");
      } else {
        brand.removeAttribute("aria-current");
      }
    });
  }

  function initMobileMenu(nav, menu) {
    const toggle = nav.querySelector(".site-nav__toggle");
    const mobile = window.matchMedia("(max-width: 640px)");

    toggle.addEventListener("click", () => {
      menu.showModal();
      toggle.setAttribute("aria-expanded", "true");
    });

    menu.addEventListener("click", (event) => {
      if (event.target.closest("a, .mobile-menu__close")) menu.close();
    });

    menu.addEventListener("close", () => {
      toggle.setAttribute("aria-expanded", "false");
    });

    mobile.addEventListener("change", (event) => {
      if (!event.matches && menu.open) menu.close();
    });
  }

  function observeNavTheme(nav) {
    const selector = "[data-theme]";
    let observer;

    function sampleY() {
      const bounds = nav.getBoundingClientRect();
      return Math.floor(bounds.top + bounds.height / 2);
    }

    function updateTheme() {
      const x = document.documentElement.clientWidth / 2;
      const section = document.elementsFromPoint(x, sampleY())
        .map((element) => element.closest(selector))
        .find(Boolean);
      const theme = section?.dataset.theme;
      nav.classList.toggle("nav--on-light", theme === "light" || theme === "lime");
    }

    function observeSections() {
      const sections = document.querySelectorAll(selector);
      observer?.disconnect();

      const y = sampleY();
      const bottomMargin = Math.max(document.documentElement.clientHeight - y - 1, 0);
      observer = new IntersectionObserver(updateTheme, {
        rootMargin: `-${y}px 0px -${bottomMargin}px 0px`,
      });
      sections.forEach((section) => observer.observe(section));
      updateTheme();
    }

    const changes = new MutationObserver((records) => {
      const sectionsChanged = records.some((record) =>
        [...record.addedNodes, ...record.removedNodes].some((node) =>
          node instanceof Element && (node.matches(selector) || node.querySelector(selector))
        )
      );
      if (sectionsChanged) observeSections();
    });

    changes.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", observeSections);
    observeSections();
  }

  if (document.body) {
    mountLayout();
  } else {
    document.addEventListener("DOMContentLoaded", mountLayout, { once: true });
  }
})();
