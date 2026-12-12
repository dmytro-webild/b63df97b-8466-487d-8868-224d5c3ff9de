import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="REV PRODUCTIONS"
          mark="× EPIC DRONE TOURS × PORSCHE"
          navItems={[
            {
              name: "Overview",
              href: "#about"
            },
            {
              name: "Guest Route",
              href: "#route"
            },
            {
              name: "Production Plan",
              href: "#plan"
            },
            {
              name: "Investment Options",
              href: "#options"
            },
            {
              name: "Portfolio",
              href: "#portfolio"
            },
            {
              name: "Confirm Call",
              href: "#contact"
            }
          ]}
          contact={{
            text: "revvideoproductions.com",
            href: "https://www.revvideoproductions.com/"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="REV PRODUCTIONS × EPIC DRONE TOURS × PORSCHE"
          links={[
            {
              text: "Guest Route (01–08)",
              href: "#route"
            },
            {
              text: "Production Plan",
              href: "#plan"
            },
            {
              text: "Investment Options",
              href: "#options"
            },
            {
              text: "REV Portfolio",
              href: "https://www.revvideoproductions.com/"
            }
          ]}
          tagline="Sophisticated luxury multiplied by exceptional performance. Prepared December 10, 2026."
          copyright="© 2026 REV Productions × Epic Drone Tours. Proposal Draft for Ismail's Review · Porsche San Diego."
        />
      </footer>
    </div>
  );
}
