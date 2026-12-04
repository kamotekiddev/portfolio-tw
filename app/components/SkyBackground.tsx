"use client";

import { useEffect, useRef } from "react";
import type { SkyScene } from "./sky-scene";

/**
 * Three.js sky behind the home page (specs/008-threejs-background): a green galaxy in dark
 * mode and warm morning light with falling leaves in light mode. The container paints a CSS gradient version of
 * the same sky, so the page looks right without JavaScript or WebGL, and before Three.js loads.
 * Three.js is imported only after mount, so it stays out of the initial bundle.
 */
export default function SkyBackground() {
   const containerRef = useRef<HTMLDivElement>(null);
   const canvasRef = useRef<HTMLCanvasElement>(null);

   useEffect(() => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;

      let sky: SkyScene | null = null;
      let disposed = false;
      const root = document.documentElement;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      const isDark = () => root.classList.contains("dark");
      const shouldAnimate = () => !reducedMotion.matches && !document.hidden;

      const onTheme = new MutationObserver(() => sky?.setDark(isDark(), reducedMotion.matches));
      const onVisibility = () => sky?.setAnimating(shouldAnimate());
      const onMotion = () => sky?.setAnimating(shouldAnimate());
      const onResize = () => sky?.resize();
      const onPointer = (event: PointerEvent) => {
         if (event.pointerType !== "mouse") return;
         sky?.setPointer(
            (event.clientX / window.innerWidth) * 2 - 1,
            (event.clientY / window.innerHeight) * -2 + 1
         );
      };
      const onContextLost = (event: Event) => {
         event.preventDefault();
         sky?.setAnimating(false);
         delete container.dataset.ready;
      };

      import("./sky-scene")
         .then(({ createSkyScene }) => {
            if (disposed) return;
            try {
               sky = createSkyScene(canvas);
            } catch {
               // No WebGL: the CSS sky stays.
               return;
            }
            sky.setDark(isDark(), true);
            sky.setAnimating(shouldAnimate());
            container.dataset.ready = "";
            onTheme.observe(root, { attributes: true, attributeFilter: ["class"] });
            document.addEventListener("visibilitychange", onVisibility);
            reducedMotion.addEventListener("change", onMotion);
            window.addEventListener("resize", onResize);
            window.addEventListener("pointermove", onPointer, { passive: true });
            canvas.addEventListener("webglcontextlost", onContextLost);
         })
         .catch(() => {
            // Chunk failed to load: the CSS sky stays.
         });

      return () => {
         disposed = true;
         onTheme.disconnect();
         document.removeEventListener("visibilitychange", onVisibility);
         reducedMotion.removeEventListener("change", onMotion);
         window.removeEventListener("resize", onResize);
         window.removeEventListener("pointermove", onPointer);
         canvas.removeEventListener("webglcontextlost", onContextLost);
         sky?.dispose();
         sky = null;
      };
   }, []);

   return (
      <div ref={containerRef} className="sky-background" aria-hidden="true">
         <canvas ref={canvasRef} />
      </div>
   );
}
