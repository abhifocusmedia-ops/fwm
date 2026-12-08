// Native CSS sticky owns the stage position. Only the scene timeline is scrubbed.
export function connectGosalites(track, stage, frame, replay) {
  let tick = 0;
  let disposed = false;
  let ready = false;
  let progress = null;
  let previousTime = 0;
  let headerOffset = -1;
  const header = document.querySelector(".fwm-site-header") || document.querySelector("header:has(nav)");
  const offset = () => {
    if (!header) {
      return Math.max(0, parseFloat(getComputedStyle(track).getPropertyValue("--fwm-nav-height")) || 80);
    }
    const style = getComputedStyle(header);
    if (style.position !== "fixed" && style.position !== "sticky") return 0;
    return Math.max(0, Math.min(innerHeight * .35, header.offsetHeight + (parseFloat(style.top) || 0)));
  };
  // Some existing smooth-scroll wrappers may have overflow:hidden. Sticky cannot
  // pin inside those wrappers, so use a route-local fallback only if necessary.
  function blockedSticky() {
    for (let node = track.parentElement; node && node !== document.body && node !== document.documentElement; node = node.parentElement) {
      const overflow = getComputedStyle(node).overflowY;
      if (overflow === "hidden" || ((overflow === "auto" || overflow === "scroll") && node.scrollHeight <= node.clientHeight + 1)) return true;
      if ((overflow === "scroll" || overflow === "auto") && node.scrollHeight > node.clientHeight + 1) return false;
    }
    return false;
  }
  const fallbackPin = blockedSticky();
  if (fallbackPin) stage.setAttribute("data-sticky-fallback", "");
  function send(restart = false) {
    if (ready && frame.contentWindow) {
      frame.contentWindow.postMessage(
        { type: "fwm-gosalites", progress: progress ?? 0, replay: restart },
        "*"
      );
    }
  }
  function request() {
    if (!disposed && !tick) tick = requestAnimationFrame(update);
  }
  function update(time) {
    tick = 0;
    if (disposed) return;
    const top = offset();
    if (headerOffset !== top) {
      headerOffset = top;
      track.style.setProperty("--gos-header-offset", top + "px");
    }
    const range = Math.max(1, track.offsetHeight - stage.offsetHeight);
    const distance = Math.max(0, Math.min(range, top - track.getBoundingClientRect().top));
    if (fallbackPin) stage.style.transform = "translate3d(0," + distance + "px,0)";
    const target = distance / range;
    // Time-based easing, not direction-dependent: scrolling upward reverses the same timeline.
    const dt = previousTime ? Math.min(50, Math.max(1, time - previousTime)) : 16;
    previousTime = time;
    progress = progress === null ? target : progress + (target - progress) * (1 - Math.exp(-dt / 75));
    if (Math.abs(target - progress) < .00015) progress = target;
    replay.hidden = target > 0.05 / 36.5 || progress > 0.05 / 36.5;
    send();
    if (progress !== target) request();
  }
  function loaded() {
    ready = true;
    send();
    request();
  }
  function restart() { send(true); }
  frame.addEventListener("load", loaded);
  replay.addEventListener("click", restart);
  // Capture covers nested scroll containers too; no wheel/touch interception.
  window.addEventListener("scroll", request, { passive: true, capture: true });
  window.addEventListener("resize", request, { passive: true });
  const resize = typeof ResizeObserver === "function" ? new ResizeObserver(request) : null;
  if (resize) {
    resize.observe(track);
    if (header) resize.observe(header);
  }
  ready = true;
  request();
  return () => {
    disposed = true;
    if (tick) cancelAnimationFrame(tick);
    resize?.disconnect();
    if (fallbackPin) { stage.removeAttribute("data-sticky-fallback"); stage.style.transform = ""; }
    frame.removeEventListener("load", loaded);
    replay.removeEventListener("click", restart);
    window.removeEventListener("scroll", request, true);
    window.removeEventListener("resize", request);
  };
}
