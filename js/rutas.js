/* Direcciones amigables de la web.
   La raíz se calcula desde la ubicación de este archivo, así funciona tanto en un
   dominio propio como dentro de una subcarpeta. */
(() => {
  "use strict";

  const root = new URL("../", document.currentScript.src);
  const at = (path) => new URL(path, root).pathname;

  window.reinaRutas = {
    inicio: at("./"),
    galeria: at("proyectos/"),
    sobreMi: at("sobre-mi/"),
    proyecto: (slug) => at(`proyectos/${encodeURIComponent(slug)}/`),

    // Imágenes y otros archivos: "img/..." vale desde cualquier carpeta.
    recurso: (path) => (/^img\//.test(path) ? at(path) : path),

    // Qué página es una URL: { pagina, slug }.
    leer(url) {
      const { pathname } = new URL(url, window.location.href);
      if (!pathname.startsWith(root.pathname)) return { pagina: null, slug: null };
      const path = pathname.slice(root.pathname.length).replace(/index\.html$/, "").replace(/\/$/, "");
      if (path === "") return { pagina: "inicio", slug: null };
      if (path === "proyectos") return { pagina: "galeria", slug: null };
      if (path === "sobre-mi") return { pagina: "sobre-mi", slug: null };
      const project = path.match(/^proyectos\/([a-z0-9-]+)$/);
      return project ? { pagina: "proyecto", slug: project[1] } : { pagina: null, slug: null };
    },
  };
})();
