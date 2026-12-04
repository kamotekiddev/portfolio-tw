import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import projects from "@/data/projects";

function ProjectLinks({ project }: { project: Project }) {
   if (!project["live-link"] && !project["github-link"]) return null;
   return (
      <div className="project-links">
         {project["live-link"] && (
            <a
               className="btn btn-primary btn-small"
               href={project["live-link"]}
               target="_blank"
               rel="noopener noreferrer"
               aria-label={`${project.liveLinkLabel || "Live demo"}: ${project.projectTitle}`}
            >
               {project.liveLinkLabel || "Live demo"}
               <FiArrowUpRight aria-hidden="true" focusable="false" />
            </a>
         )}
         {project["github-link"] && (
            <a
               className="btn btn-ghost btn-small"
               href={project["github-link"]}
               target="_blank"
               rel="noopener noreferrer"
               aria-label={`View ${project.projectTitle} source on GitHub`}
            >
               Source
               <FiArrowUpRight aria-hidden="true" focusable="false" />
            </a>
         )}
      </div>
   );
}

function Architecture({ project }: { project: Project }) {
   const architecture = project.architecture!;
   return (
      <figure className="project-diagram">
         <figcaption className="sr-only">
            {project.projectTitle} architecture: {architecture.client.name} (
            {architecture.client.detail}), {architecture.servicesLabel} (
            {architecture.services.join(", ")}),{" "}
            {architecture.backing.map((item) => `${item.name} for ${item.detail}`).join(" and ")}.
         </figcaption>
         <div className="diagram-client" aria-hidden="true">
            <strong>{architecture.client.name}</strong>
            <span>{architecture.client.detail}</span>
         </div>
         <span className="diagram-line" aria-hidden="true" />
         <div className="diagram-services" aria-hidden="true">
            <span className="diagram-label">{architecture.servicesLabel}</span>
            <div>
               {architecture.services.map((service) => (
                  <span key={service}>{service}</span>
               ))}
            </div>
         </div>
         <span className="diagram-line diagram-line-split" aria-hidden="true" />
         <div className="diagram-backing" aria-hidden="true">
            {architecture.backing.map((item) => (
               <div key={item.name}>
                  <strong>{item.name}</strong>
                  <span>{item.detail}</span>
               </div>
            ))}
         </div>
      </figure>
   );
}

export default function ProjectsSection() {
   const featured = projects
      .filter((project) => project.featuredOrder !== undefined)
      .sort((a, b) => a.featuredOrder! - b.featuredOrder!);
   const archive = projects.filter(
      (project) => project.featuredOrder === undefined
   );

   return (
      <section
         id="work"
         className="work-section content-width"
         aria-labelledby="work-heading"
      >
         <div className="section-head">
            <div>
               <p className="kicker kicker-accent">01 — Selected work</p>
               <h2 id="work-heading">What I’m building</h2>
            </div>
            <p className="section-lede">
               Two products in development, from the mobile apps people use to
               the services behind them.
            </p>
         </div>
         <div className="project-list">
            {featured.map((project, index) => {
               const [kind, status] = (project.projectKind ?? "").split(" · ");
               const hasMedia = !!project.projectImageBanner || !!project.architecture;
               return (
                  <article
                     className="project-card glass"
                     data-flip={index % 2 === 1 ? "true" : undefined}
                     key={project.id}
                     aria-labelledby={`project-${project.id}`}
                  >
                     {project.projectImageBanner ? (
                        <div className="project-image">
                           <Image
                              src={project.projectImageBanner}
                              alt={project.imageAlt || project.projectTitle}
                              width={1440}
                              height={1000}
                              sizes="(max-width: 767px) calc(100vw - 72px), 640px"
                           />
                        </div>
                     ) : (
                        project.architecture && <Architecture project={project} />
                     )}
                     <div className="project-info" data-wide={hasMedia ? undefined : "true"}>
                        {status && <p className="chip">{status}</p>}
                        <div className="project-title-block">
                           <h3 id={`project-${project.id}`}>{project.projectTitle}</h3>
                           {kind && <p className="project-kind">{kind}</p>}
                        </div>
                        <p className="project-summary">
                           {project.displaySummary || project.projectDescription}
                        </p>
                        <ul
                           className="stack-list"
                           aria-label={`${project.projectTitle} technologies`}
                        >
                           {Array.from(new Set(project.toolsUsed)).map((tool) => (
                              <li key={tool}>{tool}</li>
                           ))}
                        </ul>
                        <ProjectLinks project={project} />
                     </div>
                  </article>
               );
            })}
         </div>
         {archive.length > 0 && (
            <details className="project-archive glass">
               <summary>
                  <span>
                     More projects{" "}
                     <span className="archive-count">({archive.length})</span>
                  </span>
                  <span className="disclosure-symbol" aria-hidden="true" />
               </summary>
               <div className="archive-list">
                  {archive.map((project) => (
                     <article className="archive-project" key={project.id}>
                        <h3>{project.projectTitle}</h3>
                        <p>{project.displaySummary || project.projectDescription}</p>
                        <ProjectLinks project={project} />
                     </article>
                  ))}
               </div>
            </details>
         )}
      </section>
   );
}
