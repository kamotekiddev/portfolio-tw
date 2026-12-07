import { FiArrowUp, FiArrowUpRight } from "react-icons/fi";
import { contactLinks } from "@/data/social-links";

export default function Footer({ topHref = "#home" }: { topHref?: string }) {
   return (
      <footer className="site-footer content-width">
         <p>© {new Date().getFullYear()} Joshua Dela Cruz · kamote.dev</p>
         <div className="footer-links">
            <a href={contactLinks.linkedin} target="_blank" rel="noopener noreferrer">
               LinkedIn <FiArrowUpRight aria-hidden="true" focusable="false" />
            </a>
            <a href={contactLinks.github} target="_blank" rel="noopener noreferrer">
               GitHub <FiArrowUpRight aria-hidden="true" focusable="false" />
            </a>
            <a href={contactLinks.facebook} target="_blank" rel="noopener noreferrer">
               Facebook <FiArrowUpRight aria-hidden="true" focusable="false" />
            </a>
            <a className="footer-top-link" href={topHref}>
               Back to top <FiArrowUp aria-hidden="true" focusable="false" />
            </a>
         </div>
      </footer>
   );
}
