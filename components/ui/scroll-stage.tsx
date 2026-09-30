"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function ScrollStage({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      const sections = root.querySelectorAll<HTMLElement>("[data-window-section]");

      sections.forEach((section) => {
        const panel = section.querySelector<HTMLElement>("[data-window]");
        if (!panel) {
          return;
        }

        if (motion.matches) {
          panel.style.opacity = "";
          panel.style.filter = "";
          panel.style.transform = "";
          return;
        }

        const rect = section.getBoundingClientRect();
        const viewport = window.innerHeight;
        const enter = clamp((rect.top - viewport * 0.2) / (viewport * 0.5));
        const exit = clamp((viewport * 0.38 - rect.bottom) / (viewport * 0.48));
        const amount = Math.max(enter, exit);
        const opacity = 1 - amount * 0.62;
        const blur = amount * 4;
        const shift = enter * 16 - exit * 12;

        panel.style.opacity = opacity.toFixed(3);
        panel.style.filter = blur < 0.15 ? "" : `blur(${blur.toFixed(2)}px)`;
        panel.style.transform =
          Math.abs(shift) < 0.4 ? "" : `translate3d(0, ${shift.toFixed(2)}px, 0)`;
      });
    };

    const requestUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    motion.addEventListener("change", requestUpdate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      motion.removeEventListener("change", requestUpdate);
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
