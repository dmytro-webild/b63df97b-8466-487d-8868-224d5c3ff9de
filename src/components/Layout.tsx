import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="Rev Productions"
          navItems={[
            {
              name: "Overview",
              href: "#about"
            },
            {
              name: "Capabilities",
              href: "#services"
            },
            {
              name: "Performance",
              href: "#metrics"
            },
            {
              name: "Logistics",
              href: "#faq"
            },
            {
              name: "Initiate",
              href: "#contact"
            }
          ]}
          contact={{
            text: "hello@revproductions.com",
            href: "mailto:hello@revproductions.com"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="Rev Productions"
          links={[
            {
              text: "Capabilities",
              href: "#services"
            },
            {
              text: "Technical Metrics",
              href: "#metrics"
            },
            {
              text: "Production Contact",
              href: "#contact"
            },
            {
              text: "Privacy Policy",
              href: "#"
            }
          ]}
          tagline="Precision aerial tracking and cinematic production engineered for Porsche performance."
          copyright="© 2026 Rev Productions. All rights reserved. San Diego, CA."
        />
      </footer>
    </div>
  );
}
