/* Inercia breve para los pasos de la rueda. El gesto táctil y los
   desplazamientos continuos del trackpad conservan su impulso natural. */
(() => {
  "use strict";

  const enabled = matchMedia("(any-pointer: fine) and (prefers-reduced-motion: no-preference)");
  let frame = 0;
  let lastTime = 0;
  let target = 0;
  let position = 0;

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function advance(time) {
    // Una barra de desplazamiento, un ancla o el teclado pueden tomar el control.
    if (Math.abs(scrollY - position) > 1) return stop();
    const dt = Math.min(64, Math.max(1, time - lastTime));
    lastTime = time;
    position += (target - position) * (1 - Math.exp(-dt / 96));
    if (Math.abs(target - position) < .75) position = target;
    scrollTo({ top: position, behavior: "instant" });
    frame = position === target ? 0 : requestAnimationFrame(advance);
  }

  function wheel(event) {
    const { deltaMode, deltaY, deltaX } = event;
    const stepped = deltaMode === 1 ||
      (deltaMode === 0 && Number.isInteger(deltaY) && Math.abs(deltaY) >= 80);
    if (!stepped || deltaX || event.ctrlKey || event.shiftKey || event.metaKey ||
        event.altKey || event.defaultPrevented || !event.cancelable ||
        event.target.closest?.("dialog, textarea, select, input, [contenteditable]")) return stop();

    const limit = document.documentElement.scrollHeight - innerHeight;
    const delta = deltaY * (deltaMode === 1 ? 32 : 1);
    if (limit <= 0 || (scrollY <= 0 && delta < 0) || (scrollY >= limit && delta > 0)) return stop();
    event.preventDefault();
    if (!frame || Math.abs(scrollY - position) > 1 || (target - position) * delta < 0) {
      position = target = scrollY;
      lastTime = performance.now() - 8;
    }
    target = Math.max(0, Math.min(limit, target + delta));
    if (!frame) frame = requestAnimationFrame(advance);
  }

  function sync() {
    stop();
    if (enabled.matches) window.addEventListener("wheel", wheel, { passive: false });
    else window.removeEventListener("wheel", wheel);
  }
  for (const type of ["pointerdown", "keydown", "touchstart", "pagehide", "hashchange"]) {
    window.addEventListener(type, stop, { passive: true });
  }
  enabled.addEventListener("change", sync);
  sync();
})();
