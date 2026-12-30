// Microsoft Clarity sin cookies. Solo mide en angireina.com, no en la prueba ni en la compu.
(() => {
  "use strict";
  if (!["angireina.com", "www.angireina.com"].includes(location.hostname)) return;

  const evento = (...datos) => (window.clarity.q = window.clarity.q || []).push(datos);
  window.clarity = window.clarity || function () { evento(...arguments); };
  window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });

  document.addEventListener("click", (e) => {
    const enlace = e.target.closest?.('a[href^="https://wa.me"], a[href^="mailto:"]');
    if (enlace) window.clarity("event", enlace.protocol === "mailto:" ? "clic_email" : "clic_whatsapp");
  });

  const cargar = () => {
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.clarity.ms/tag/wf8t3wlne2";
    document.head.append(script);

    const aviso = document.createElement("p");
    aviso.style.cssText = "display:block;width:100%;margin:8px 0 0;padding:0 16px;font:400 12px/1.5 system-ui,sans-serif;opacity:.75;text-align:center";
    aviso.innerHTML = 'Uso Microsoft Clarity, sin cookies, para entender cómo se usa la web. <a href="https://privacy.microsoft.com/es-es/privacystatement" style="color:inherit">Privacidad</a>';
    document.querySelector("footer")?.append(aviso);
  };
  if (document.readyState === "complete") cargar();
  else addEventListener("load", cargar, { once: true });
})();
