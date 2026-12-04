"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { FiMenu, FiX } from "react-icons/fi";

/** Below this width the header links and theme toggle move into the Menu panel (globals.css). */
const DESKTOP_QUERY = "(min-width: 760px)";

/**
 * Wraps the header links and theme toggle (specs/009-sky-redesign). On desktop the panel is
 * an inline row. On phones, once hydrated, it becomes a dropdown opened by the Menu button;
 * without JavaScript the links stay visible under the logo, so navigation never depends on it.
 */
export default function MobileMenu({ children }: { children: ReactNode }) {
   const [open, setOpen] = useState(false);
   const [enhanced, setEnhanced] = useState(false);
   const panelRef = useRef<HTMLDivElement>(null);
   const buttonRef = useRef<HTMLButtonElement>(null);

   useEffect(() => {
      setEnhanced(true);
      const desktop = window.matchMedia(DESKTOP_QUERY);
      const onChange = () => {
         if (desktop.matches) setOpen(false);
      };
      desktop.addEventListener("change", onChange);
      return () => desktop.removeEventListener("change", onChange);
   }, []);

   useEffect(() => {
      if (!open) return;
      const onKey = (event: KeyboardEvent) => {
         if (event.key !== "Escape") return;
         setOpen(false);
         buttonRef.current?.focus();
      };
      const onPointer = (event: PointerEvent) => {
         const target = event.target as Node;
         if (panelRef.current?.contains(target) || buttonRef.current?.contains(target)) return;
         setOpen(false);
      };
      document.addEventListener("keydown", onKey);
      document.addEventListener("pointerdown", onPointer);
      return () => {
         document.removeEventListener("keydown", onKey);
         document.removeEventListener("pointerdown", onPointer);
      };
   }, [open]);

   return (
      <>
         <div
            ref={panelRef}
            id="site-menu"
            className="header-panel"
            data-enhanced={enhanced ? "true" : undefined}
            data-open={open ? "true" : undefined}
            onClick={(event) => {
               // Choosing a link closes the menu; the theme toggle keeps it open.
               if ((event.target as Element).closest("a")) setOpen(false);
            }}
         >
            {children}
         </div>
         <button
            ref={buttonRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
         >
            {open ? <FiX aria-hidden="true" focusable="false" /> : <FiMenu aria-hidden="true" focusable="false" />}
            <span>{open ? "Close" : "Menu"}</span>
         </button>
      </>
   );
}
