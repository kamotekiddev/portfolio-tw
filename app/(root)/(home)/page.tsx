import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { homeJsonLd } from "@/lib/site";
import AboutSection from "./components/AboutSection";
import HeroSection from "./components/HeroSection";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceSection from "./components/ExperienceSection";
import ContactSection from "./components/ContactSection";
import BlogSection from "./components/BlogSection";

// The canonical lives here, not in the root layout, so pages like the 404
// don't inherit a canonical that points at the home page.
export const metadata: Metadata = {
   alternates: { canonical: "/" },
};

export default function Home() {
   return (
      <main id="main-content" tabIndex={-1} className="home-main">
         <JsonLd data={homeJsonLd()} />
         <HeroSection />
         <ProjectsSection />
         <ExperienceSection />
         <AboutSection />
         <BlogSection />
         <ContactSection />
      </main>
   );
}
