(() => {
  "use strict";

  const projects = [
    {
      slug: "tochigo",
      enInicio: true,
      mockupInicio: "img/inicio/tochigo-800.webp",
      mockupChico: "img/inicio/tochigo-480.webp",
      mockupSize: [800, 922],
      num: 1,
      name: "Tochigo",
      logo: "img/logos/tochigo-claro.webp",
      logoSize: [425, 162],
      logoOnHero: "img/logos/tochigo-claro.png",
      type: "client",
      rubro: "Antojitos venezolanos",
      servicioCorto: "Branding",
      servicioLargo: "Branding",
      categories: ["Branding"],
      theme: {
        light: false,
        bg: "#BE2D1F",
        ink: "#FFF8EC",
        accentBtn: "#F4C533",
        accentInk: "#2C241F",
        hero: "#BE2D1F",
      },
      cover: "tochigo-tequeno",
      coverHover: null,
      secondary: { src: "img/proyectos/tochigo/caja-detalle.webp", srcset: "img/proyectos/tochigo/caja-detalle-220.webp 220w, img/proyectos/tochigo/caja-detalle-420.webp 420w, img/proyectos/tochigo/caja-detalle.webp 600w", alt: "Bandeja de Tochigo con faja roja" },
      gallery: [],
      beforeAfter: null,
      text: "Tochigo hace tequeños venezolanos en Villa Gobernador Gálvez. Diseñé una identidad cálida y con hambre: logo, colores, tipografías y una propuesta de packaging y uniformes. Todo gira alrededor de una idea: el antojo se comparte.",
    },
    {
      slug: "puro-ticket",
      enInicio: true,
      mockupInicio: "img/inicio/puro-ticket-800.webp",
      mockupChico: "img/inicio/puro-ticket-480.webp",
      mockupSize: [800, 914],
      num: 2,
      name: "Puro Ticket",
      logo: "img/logos/puro-ticket.webp",
      logoTarjeta: "img/logos/puro-ticket-tarjeta.webp",
      logoSize: [640, 88],
      logoOnHero: "img/logos/puro-ticket.png",
      type: "client",
      rubro: "Ticketera nacional",
      servicioCorto: "Rebranding y presentación",
      servicioLargo: "Rebranding y presentación",
      categories: ["Branding"],
      theme: {
        light: false,
        bg: "#000228",
        ink: "#FFFFFF",
        accentBtn: "#00FFEC",
        accentInk: "#000228",
        hero: "#000228",
      },
      cover: "puro-ticket-despues",
      coverHover: null,
      secondary: { src: "img/proyectos/puro-ticket/antes-detalle.webp", srcset: "img/proyectos/puro-ticket/antes-detalle-220.webp 220w, img/proyectos/puro-ticket/antes-detalle-420.webp 420w, img/proyectos/puro-ticket/antes-detalle.webp 600w", alt: "Logo anterior de Puro Ticket" },
      gallery: [],
      beforeAfter: null,
      text: "Puro Ticket, una ticketera de Concepción, Chile, quería verse más fresca y moderna. En el logo nuevo, la O se vuelve un destello, el brillo del show, y la I lleva el borde troquelado de una entrada. También armé la presentación de la marca.",
    },
    {
      slug: "the-villain-music",
      enInicio: true,
      mockupInicio: "img/inicio/the-villain-music-800.webp",
      mockupChico: "img/inicio/the-villain-music-480.webp",
      mockupSize: [800, 911],
      num: 3,
      name: "The Villain Music",
      logo: "img/logos/tvm-blanco.webp",
      logoTarjeta: "img/logos/tvm-blanco-tarjeta.webp",
      logoSize: [498, 512],
      logoOnHero: "img/logos/tvm-blanco.png",
      type: "client",
      rubro: "Música · Italia",
      servicioCorto: "Social media, estrategia y contenido con IA",
      servicioLargo: "Social media, estrategia y contenido con IA",
      categories: ["Redes", "Edición de videos"],
      theme: {
        light: false,
        bg: "#242020",
        ink: "#FFFFFF",
        accentBtn: "#841100",
        accentInk: "#FFFFFF",
        hero: "#242020",
      },
      cover: null,
      coverHover: null,
      secondary: { src: "img/proyectos/the-villain-music/logo-detalle.webp", srcset: "img/proyectos/the-villain-music/logo-detalle-220.webp 220w, img/proyectos/the-villain-music/logo-detalle-420.webp 420w, img/proyectos/the-villain-music/logo-detalle.webp 600w", alt: "Adorno navideño con el logo de The Villain Music" },
      gallery: [],
      beforeAfter: null,
      text: "Creación de contenido para The Villain Music (TVM), el proyecto musical de una clienta de Italia: reels y carruseles para sus redes. El artista, Jacob Demoke, está creado con inteligencia artificial: generé las imágenes y los videos, y también hice la edición.",
    },
    {
      slug: "lumiere",
      enInicio: true,
      mockupInicio: "img/inicio/lumiere-800.webp",
      mockupChico: "img/inicio/lumiere-480.webp",
      mockupSize: [800, 1200],
      num: 4,
      name: "Lumière",
      logo: "img/logos/lumiere.svg",
      logoSize: [1527, 622],
      logoOnHero: "img/logos/lumiere.svg",
      type: "client",
      rubro: "Cake shop · Estados Unidos",
      servicioCorto: "Identidad de marca",
      servicioLargo: "Identidad de marca",
      categories: ["Branding"],
      theme: {
        light: false,
        bg: "#24110A",
        ink: "#F9ECC7",
        accentBtn: "#D6BA6A",
        accentInk: "#1D0F08",
        hero: "#24110A",
      },
      cover: null,
      coverHover: null,
      secondary: { src: "img/proyectos/lumiere/delantal.webp", srcset: "img/proyectos/lumiere/delantal-220.webp 220w, img/proyectos/lumiere/delantal-420.webp 420w, img/proyectos/lumiere/delantal.webp 1500w", alt: "Delantal de Lumière Cake Shop con el logo" },
      gallery: [],
      beforeAfter: null,
      text: "Lumière es una cake shop de Estados Unidos, de inspiración francesa. Rediseñé su logo, donde la L dejó de ser adorno y pasó a ser letra, y armé colores, tipografías y piezas de la marca.",
    },
    {
      slug: "lu-crochet",
      enInicio: true,
      mockupInicio: "img/inicio/lu-crochet-800.webp",
      mockupChico: "img/inicio/lu-crochet-480.webp",
      mockupSize: [800, 1067],
      num: 4,
      name: "Lú Crochet",
      logo: "img/logos/lu-crochet.svg",
      logoSize: [1330, 1430],
      logoOnHero: "img/logos/lu-crochet.svg",
      type: "client",
      rubro: "Tejidos a crochet para bebés",
      servicioCorto: "Identidad y packaging",
      servicioLargo: "Identidad y packaging",
      categories: ["Branding"],
      theme: {
        light: true,
        bg: "#AAB9D3",
        ink: "#3E3127",
        accentBtn: "#3E3127",
        accentInk: "#F7F3EB",
        hero: "#AAB9D3",
      },
      cover: null,
      coverHover: null,
      secondary: { src: "img/proyectos/lu-crochet/bolsa.webp", srcset: "img/proyectos/lu-crochet/bolsa-220.webp 220w, img/proyectos/lu-crochet/bolsa-420.webp 420w, img/proyectos/lu-crochet/bolsa.webp 1120w", alt: "Bolsa celeste de Lú Crochet cosida con lana" },
      gallery: [],
      beforeAfter: null,
      text: "Lú Crochet es una marca de tejidos a crochet para bebés. Una sola hebra hace todo: forma el logo, dibuja lo que trae cada paquete, cose la caja y es la manija de la bolsa.",
    },
    {
      slug: "rocio-goni",
      enInicio: true,
      mockupInicio: "img/inicio/rocio-goni-800.webp",
      mockupChico: "img/inicio/rocio-goni-480.webp",
      mockupSize: [800, 911],
      num: 4,
      name: "Rocío Goñi",
      logo: "img/logos/rocio-goni.svg",
      logoSize: [388, 320],
      logoOnHero: "img/logos/rocio-goni.svg",
      type: "client",
      rubro: "Biotecnología",
      servicioCorto: "Identidad y papelería",
      servicioLargo: "Identidad y papelería",
      categories: ["Branding"],
      theme: {
        light: false,
        bg: "#0D6653",
        ink: "#FFFFFF",
        accentBtn: "#CADFA7",
        accentInk: "#0A1F1A",
        hero: "#0D6653",
      },
      cover: null,
      coverHover: null,
      secondary: { src: "img/proyectos/rocio-goni/hoja-detalle.webp", srcset: "img/proyectos/rocio-goni/hoja-detalle-220.webp 220w, img/proyectos/rocio-goni/hoja-detalle-420.webp 420w, img/proyectos/rocio-goni/hoja-detalle.webp 600w", alt: "Hoja membretada de Rocío Goñi" },
      gallery: [],
      beforeAfter: null,
      text: "Rocío Goñi es licenciada en Biotecnología, asesora y profesora universitaria. Diseñé su monograma, sus tarjetas y su papelería.",
    },
    {
      slug: "gragea",
      enInicio: true,
      mockupInicio: "img/inicio/gragea-800.webp",
      mockupChico: "img/inicio/gragea-480.webp",
      mockupSize: [800, 911],
      num: 5,
      name: "Gragea",
      logo: "img/logos/gragea-crema.svg",
      logoSize: [1126, 344],
      logoOnHero: "img/logos/gragea-crema.svg",
      type: "personal",
      rubro: "Brunch & bakery",
      servicioCorto: "Branding, piezas impresas y redes",
      servicioLargo: "Branding, piezas impresas y redes",
      categories: ["Branding", "Redes"],
      theme: {
        light: true,
        bg: "#CF6381",
        ink: "#230F0A",
        accentBtn: "#563025",
        accentInk: "#F6E6D5",
        hero: "#CF6381",
      },
      cover: null,
      coverHover: null,
      secondary: { src: "img/proyectos/gragea/gea-detalle.svg", alt: "Gea, la nutria de Gragea, abrazada a una gragea gigante" },
      gallery: [],
      beforeAfter: null,
      text: "Gragea es una marca conceptual de brunch & bakery: el detalle que alegra la mesa. Tiene un logo de letras propias, colores de pastelería y a Gea, una nutria con delantal que aparece en vasos, bolsas y uniformes. Las imágenes son mockups; las ilustraciones se hicieron con ayuda de inteligencia artificial.",
    },
    {
      slug: "kaelum",
      enInicio: true,
      mockupInicio: "img/inicio/kaelum-800.webp",
      mockupChico: "img/inicio/kaelum-480.webp",
      mockupSize: [800, 911],
      num: 6,
      name: "kælum",
      logo: "img/logos/kaelum.svg",
      logoSize: [1200, 311],
      logoOnHero: "img/logos/kaelum.svg",
      type: "personal",
      rubro: "Ropa básica",
      servicioCorto: "Branding, packaging y redes",
      servicioLargo: "Branding, packaging y redes",
      categories: ["Branding", "Redes"],
      theme: {
        light: true,
        bg: "#CDC1B4",
        ink: "#1A1B1E",
        accentBtn: "#1A1B1E",
        accentInk: "#E7E3DA",
        hero: "#CDC1B4",
      },
      cover: null,
      coverHover: null,
      secondary: { src: "img/proyectos/kaelum/etiqueta-detalle.webp", srcset: "img/proyectos/kaelum/etiqueta-detalle-220.webp 220w, img/proyectos/kaelum/etiqueta-detalle-420.webp 420w, img/proyectos/kaelum/etiqueta-detalle.webp 600w", alt: "Etiqueta de cuello de kælum con el talle M en cobre" },
      gallery: [],
      beforeAfter: null,
      text: "kælum es una marca conceptual de ropa básica con un detalle street. Diseñé el logo, las etiquetas, el packaging y las redes.",
    },
  ];

  // Los proyectos con oculto: true no se ven en ningún lado de la web. Para mostrar uno, borrar esa línea
  // y correr: node herramientas/generar-proyectos.mjs
  const visibles = projects.filter((project) => !project.oculto);
  visibles.forEach((project, index) => { project.num = index + 1; });

  function getProject(slug) {
    return visibles.find((project) => project.slug === slug) ?? null;
  }

  function getNext(slug) {
    const index = visibles.findIndex((project) => project.slug === slug);
    return index === -1 ? null : visibles[(index + 1) % visibles.length];
  }

  function brandLogo(src, loading = "eager") {
    const image = document.createElement("img");
    image.className = "brand-logo";
    image.loading = loading;
    const project = visibles.find((project) => project.logo === src);
    const size = project?.logoSize;
    if (size) [image.width, image.height] = size;
    if (loading === "lazy" && project?.logoTarjeta && size) {
      // El ancho de la tarjeta cambia entre carrusel, grilla y galería.
      image.sizes = "auto, " + size[0] + "px";
      image.srcset = window.reinaRutas.recurso(project.logoTarjeta) + " " + size[0] / 2 + "w, " +
        window.reinaRutas.recurso(src) + " " + size[0] + "w";
    }
    image.src = window.reinaRutas.recurso(src);
    image.alt = "";
    image.decoding = "async";
    return image;
  }

  function setProjectCover(placeholder, project) {
    placeholder.querySelector("span").textContent = project.name;
    placeholder.dataset.src = window.reinaRutas.recurso(project.cover);
    placeholder.dataset.alt = project.coverAlt;
    placeholder.dataset.fit = "contain";
  }

  window.brandLogo = brandLogo;
  window.setProjectCover = setProjectCover;
  window.PROJECTS = visibles;
  window.getProject = getProject;
  window.getNext = getNext;
})();
