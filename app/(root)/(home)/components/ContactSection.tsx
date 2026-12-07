import { FiArrowUpRight } from "react-icons/fi";
import { contactLinks } from "@/data/social-links";

export default function ContactSection() {
   return (
      <section
         id="contact"
         className="contact-section content-width"
         aria-labelledby="contact-heading"
      >
         <div className="contact-panel glass-strong">
            <div className="contact-title">
               <p className="kicker kicker-accent">05 — Contact</p>
               <h2 id="contact-heading">Let’s build useful software.</h2>
            </div>
            <div className="contact-body">
               <p>
                  I’m interested in software engineering and development
                  opportunities, including roles involving AI-enabled products.
                  If your team needs someone who enjoys designing solutions and
                  building across the stack, let’s talk.
               </p>
               <div className="contact-actions">
                  <a
                     className="btn btn-primary"
                     href={contactLinks.linkedin}
                     target="_blank"
                     rel="noopener noreferrer"
                  >
                     Contact me on LinkedIn{" "}
                     <FiArrowUpRight aria-hidden="true" focusable="false" />
                  </a>
                  <a
                     className="btn btn-ghost"
                     href={contactLinks.github}
                     target="_blank"
                     rel="noopener noreferrer"
                  >
                     GitHub{" "}
                     <FiArrowUpRight aria-hidden="true" focusable="false" />
                  </a>
               </div>
            </div>
         </div>
      </section>
   );
}
