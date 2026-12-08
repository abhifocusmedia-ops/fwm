"use client";

import { useEffect, useRef } from "react";

/**
 * One observer per detail page. Motion is progressive: without JS,
 * IntersectionObserver, or with reduced motion enabled, nothing is hidden.
 * The navigation and the page's layout are never pinned or transformed.
 */
export function ProjectMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = marker.current?.closest<HTMLElement>(".fwm-work-v3");
    if (!root || !("IntersectionObserver" in window)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const elements = Array.from(root.querySelectorAll<HTMLElement>("[data-wv3-reveal]"));
    let observer: IntersectionObserver | undefined;
    const cleanupPointer: (() => void)[] = [];

    function reveal(el: HTMLElement) {
      el.dataset.wv3Visible = "true";
      observer?.unobserve(el);
    }
    function stop() {
      observer?.disconnect();
      observer = undefined;
      delete root!.dataset.wv3Motion;
      elements.forEach(el => { delete el.dataset.wv3Visible; });
    }
    function start() {
      stop();
      if (reduced.matches) return;
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) reveal(entry.target as HTMLElement);
        });
      }, { threshold: 0.06, rootMargin: "0px 0px -5% 0px" });
      // Already-scrolled-past elements should not disappear on history restore.
      for (const el of elements) {
        if (el.getBoundingClientRect().bottom <= 0) el.dataset.wv3Visible = "true";
        else observer.observe(el);
      }
      root!.dataset.wv3Motion = "ready";
    }

    // Keep keyboard navigation usable even before an element has been observed.
    const onFocus = (event: FocusEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement) {
        const item = target.closest<HTMLElement>("[data-wv3-reveal]");
        if (item) reveal(item);
      }
    };
    root.addEventListener("focusin", onFocus);

    // Extremely subtle perspective, only with a real mouse/trackpad.
    for (const button of root.querySelectorAll<HTMLElement>(".wv3-art-button")) {
      const reset = () => {
        button.style.removeProperty("--wv3-rotate-x");
        button.style.removeProperty("--wv3-rotate-y");
      };
      const move = (event: PointerEvent) => {
        if (reduced.matches || !fine.matches || event.pointerType !== "mouse") return;
        const bounds = button.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        button.style.setProperty("--wv3-rotate-x", `${(-y * 2.5).toFixed(2)}deg`);
        button.style.setProperty("--wv3-rotate-y", `${(x * 2.5).toFixed(2)}deg`);
      };
      button.addEventListener("pointermove", move);
      button.addEventListener("pointerleave", reset);
      button.addEventListener("pointercancel", reset);
      cleanupPointer.push(() => {
        button.removeEventListener("pointermove", move);
        button.removeEventListener("pointerleave", reset);
        button.removeEventListener("pointercancel", reset);
        reset();
      });
    }
    reduced.addEventListener("change", start);
    start();
    return () => {
      stop();
      reduced.removeEventListener("change", start);
      root.removeEventListener("focusin", onFocus);
      cleanupPointer.forEach(cleanup => cleanup());
    };
  }, []);
  return <span hidden ref={marker} aria-hidden="true" />;
}
