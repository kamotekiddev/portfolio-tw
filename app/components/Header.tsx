import Logo from "./Logo";
import MainNav from "./MainNav";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";

/** `current` names the site area the page belongs to, for the nav highlight. */
export default function Header({ current }: { current?: "home" | "blog" }) {
   return (
      <header className="site-header">
         <div className="header-inner content-width">
            <div className="header-bar">
               <Logo />
               <MobileMenu>
                  <MainNav current={current} />
                  <div className="header-theme">
                     {/* Shown in the phone menu only; the toggle's own name states the mode. */}
                     <span className="header-theme-label" aria-hidden="true">
                        Theme
                     </span>
                     <div className="header-controls">
                        <ThemeToggle />
                     </div>
                  </div>
               </MobileMenu>
            </div>
         </div>
      </header>
   );
}
