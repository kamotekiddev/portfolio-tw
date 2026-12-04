import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SkyBackground from "@/components/SkyBackground";

export default function BlogLayout({ children }: { children: ReactNode }) {
   return (
      <div id="top" className="blog-shell">
         <SkyBackground />
         <a className="skip-link" href="#main-content">
            Skip to content
         </a>
         <Header current="blog" />
         {children}
         <Footer topHref="#top" />
      </div>
   );
}
