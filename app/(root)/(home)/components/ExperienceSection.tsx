import { FiArrowUpRight } from "react-icons/fi";
import experiences from "@/data/experiences";

export default function ExperienceSection() {
   return (
      <section
         id="experience"
         className="experience-section content-width"
         aria-labelledby="experience-heading"
      >
         <div className="section-head">
            <div>
               <p className="kicker kicker-accent">02 — Experience</p>
               <h2 id="experience-heading">Where I’ve worked</h2>
            </div>
         </div>
         <ol className="timeline glass">
            {experiences.map((experience) => (
               <li
                  className="timeline-item"
                  key={`${experience.company.name}-${experience.datetime}`}
               >
                  <p
                     className="timeline-date"
                     data-current={experience.datetime.includes("Present") ? "true" : undefined}
                  >
                     {experience.datetime}
                  </p>
                  <div className="timeline-role">
                     <h3>{experience.title}</h3>
                     <p>
                        {experience.company.link ? (
                           <a
                              href={experience.company.link}
                              target="_blank"
                              rel="noopener noreferrer"
                           >
                              {experience.company.name}
                              <FiArrowUpRight aria-hidden="true" focusable="false" />
                           </a>
                        ) : (
                           experience.company.name
                        )}
                        {experience.engagement && ` · ${experience.engagement}`}
                     </p>
                  </div>
                  <p className="timeline-summary">
                     {experience.summary ?? experience.responsibilities[0]}
                  </p>
               </li>
            ))}
         </ol>
      </section>
   );
}
