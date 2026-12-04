import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageMotion from "@/components/PageMotion";
import SkyBackground from "@/components/SkyBackground";

export default function Layout({ children }: { children: ReactNode }) {
   return (
      <div id="home">
         <SkyBackground />
         <a className="skip-link" href="#main-content">
            Skip to content
         </a>
         <Header current="home" />
         {children}
         <Footer />
         <PageMotion />
      </div>
   );
}
