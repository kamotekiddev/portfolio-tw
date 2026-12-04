"use client";

import { useEffect } from "react";

/** A heading counts as current once its top passes this far below the sticky header. */
const LINE_PX = 140;

/**
 * Marks the "On this page" link of the section being read with aria-current="location"
 * (specs/009-sky-redesign). The links are server-rendered; without JavaScript none is marked.
 */
export default function ArticleSectionSpy({ ids }: { ids: string[] }) {
   useEffect(() => {
      const headings = ids
         .map((id) => document.getElementById(id))
         .filter((element): element is HTMLElement => element !== null);
      if (headings.length === 0) return;
      const links = Array.from(
         document.querySelectorAll<HTMLAnchorElement>(".article-contents-list a")
      );
      let frame = 0;
      let current = "";

      const update = () => {
         cancelAnimationFrame(frame);
         frame = requestAnimationFrame(() => {
            let id = headings[0].id;
            for (const heading of headings) {
               if (heading.getBoundingClientRect().top <= LINE_PX) id = heading.id;
            }
            if (id === current) return;
            current = id;
            const href = `#${encodeURIComponent(id)}`;
            links.forEach((link) => {
               if (link.getAttribute("href") === href) link.setAttribute("aria-current", "location");
               else link.removeAttribute("aria-current");
            });
         });
      };

      update();
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      return () => {
         cancelAnimationFrame(frame);
         window.removeEventListener("scroll", update);
         window.removeEventListener("resize", update);
         links.forEach((link) => link.removeAttribute("aria-current"));
      };
   }, [ids]);

   return null;
}
