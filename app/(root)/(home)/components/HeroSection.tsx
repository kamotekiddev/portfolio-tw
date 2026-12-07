import Link from "next/link";
import { FiArrowDownRight, FiArrowUpRight } from "react-icons/fi";
import { contactLinks } from "@/data/social-links";
import experiences from "@/data/experiences";
import projects from "@/data/projects";
import { getPublishedPosts } from "@/data/blog";

export default function HeroSection() {
   const role = experiences[0];
   const since = role.datetime.split("–")[0].trim();
   const building = projects
      .filter((project) => project.featuredOrder !== undefined)
      .sort((a, b) => a.featuredOrder! - b.featuredOrder!)
      .map((project) => project.projectTitle);
   const latest = getPublishedPosts()[0];

   return (
      <section className="hero content-width" aria-labelledby="hero-heading">
         <div className="hero-copy">
            <p className="status-chip">
               <span className="status-dot" aria-hidden="true" />
               Open to software engineering roles
            </p>
            <p className="kicker" aria-hidden="true">Joshua Dela Cruz · Software Engineer</p>
            <h1 id="hero-heading" className="hero-heading">
               {/* Name and role read first for search engines and screen readers;
                   the kicker above already shows them visually. */}
               <span className="sr-only">Joshua Dela Cruz, Software Engineer: </span>
               I design systems and build apps.
            </h1>
            <p className="hero-intro">
               Based in Metro Manila, I build across the frontend and backend,
               compare technical approaches, and explore how AI can support both
               products and the development process.
            </p>
            <div className="hero-actions">
               <a className="btn btn-primary" href="#work">
                  Explore my work{" "}
                  <FiArrowDownRight aria-hidden="true" focusable="false" />
               </a>
               <a
                  className="btn btn-ghost"
                  href={contactLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
               >
                  Let’s talk{" "}
                  <FiArrowUpRight aria-hidden="true" focusable="false" />
               </a>
            </div>
         </div>
         <aside className="now-card glass" aria-labelledby="now-heading">
            {/* A label, not a heading: it names the aside but is not a page section. */}
            <p id="now-heading" className="kicker">
               Now
            </p>
            <ul>
               <li>
                  <strong>
                     {role.title} at {role.company.name}
                  </strong>
                  <span>Since {since}</span>
               </li>
               {building.length > 0 && (
                  <li>
                     <strong>Building {building.join(" and ")}</strong>
                     <span>
                        {building.length === 2
                           ? "Two marketplaces, both in development"
                           : "In development"}
                     </span>
                  </li>
               )}
               {latest && (
                  <li>
                     <strong>Writing about AI-assisted development</strong>
                     <span>
                        Latest:{" "}
                        <Link href={`/blog/${latest.slug}`}>{latest.title}</Link>
                     </span>
                  </li>
               )}
            </ul>
         </aside>
      </section>
   );
}
