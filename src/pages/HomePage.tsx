import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import AboutStatementBand from "@/components/sections/about/AboutStatementBand";
import GuestRouteSection from "@/components/sections/route/GuestRouteSection";
import ProductionPlanGrid from "@/components/sections/plan/ProductionPlanGrid";
import InvestmentOptionsCards from "@/components/sections/pricing/InvestmentOptionsCards";
import PortfolioShowcase from "@/components/sections/portfolio/PortfolioShowcase";
import TestimonialPortraitQuote from "@/components/sections/testimonial/TestimonialPortraitQuote";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";

export default function HomePage() {
  return (
    <>
      <ModelStage
        src="https://storage.googleapis.com/webild/default/models/sports-car/model.fd149a09dc4d.glb"
        scale={3.7}
        fixed={{
          sm: {
            y: 0.8,
            scale: 0.7
          },
          scroll: {
            rotate: 540,
            tilt: 14,
            scale: 0.08,
            x: 0.05
          }
        }}
        dpr={{
          lg: 1.5,
          sm: 1.25
        }}
      />

      <LoaderWordmarkHandoff
        brand="REV PRODUCTIONS × EPIC DRONE TOURS × PORSCHE"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="PORSCHE SAN DIEGO · REV PRODUCTIONS × EPIC DRONE TOURS"
          title="A guided welcome through Porsche San Diego"
          description="A joint production by REV Productions and Epic Drone Tours creating a continuous, cinematic FPV flight through Porsche San Diego's facility."
          primaryButton={{
            text: "Review options",
            href: "#options"
          }}
          secondaryButton={{
            text: "The Guest Route",
            href: "#route"
          }}
          scrollLabel="Scroll to discover proposal"
          introDelay={1.7}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementBand" data-webild-section-id="AboutStatementBand-1" data-section="about" className="relative z-[45]">
        <AboutStatementBand
          tag="01 / COLLABORATION & EXPERIENCE"
          title="Sophisticated luxury multiplied by exceptional performance."
          description="REV Productions and Epic Drone Tours join forces to bring the Porsche experience into motion, pairing Porsche’s performance and precision with a warm, easy-to-follow guest journey."
          button={{
            text: "Explore production plan",
            href: "#plan"
          }}
          visionTag="02 / PROPOSAL OBJECTIVE"
          items={[
            {
              title: "30–60 SEC FILM"
            },
            {
              title: "REV × EPIC DRONE"
            },
            {
              title: "SUBTLE WAYFINDING"
            }
          ]}
          line="✦ Joint Proposal Prepared December 10, 2026 · REV Productions × Epic Drone Tours for Ismail's Review"
        />
      </div>

      <div id="route" data-webild-section="GuestRouteSection" data-webild-section-id="GuestRouteSection-1" data-section="route" className="relative z-[45]">
        <GuestRouteSection />
      </div>

      <div id="plan" data-webild-section="ProductionPlanGrid" data-webild-section-id="ProductionPlanGrid-1" data-section="plan" className="relative z-[45]">
        <ProductionPlanGrid />
      </div>

      <div id="options" data-webild-section="InvestmentOptionsCards" data-webild-section-id="InvestmentOptionsCards-1" data-section="options" className="relative z-[45]">
        <InvestmentOptionsCards />
      </div>

      <div id="portfolio" data-webild-section="PortfolioShowcase" data-webild-section-id="PortfolioShowcase-1" data-section="portfolio" className="relative z-[45]">
        <PortfolioShowcase />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPortraitQuote" data-webild-section-id="TestimonialPortraitQuote-1" data-section="testimonial" className="relative z-[45]">
        <TestimonialPortraitQuote
          label="05 / Client Endorsements"
          title="Trusted by luxury visual directors"
          items={[
            {
              quote: "REV Productions and Epic Drone Tours delivered insane FPV drone tracking shots for our automotive shoot. The 10-bit RAW footage and precision framing at high speeds were unmatched.",
              name: "Jordan Hayes",
              role: "Executive Producer, Coastal Media",
              imageSrc: "https://img.b2bpic.net/free-photo/young-attractive-student-is-carrying-special-lamp-while-posing-photographer_613910-12972.jpg?_wi=2",
              imageAlt: "Portrait of Executive Producer Jordan Hayes"
            },
            {
              quote: "Working with the REV x Epic Drone Tours team on high-velocity luxury sets gives us complete confidence. Their zero-downtime workflow and real-time FPV feed made live monitoring seamless.",
              name: "Olivia Henderson",
              role: "Creative Director, Apex Visuals",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-woman-using-digital-tablet-home-office_329181-4278.jpg?_wi=2",
              imageAlt: "Portrait of Creative Director Olivia Henderson"
            },
            {
              quote: "Their customized heavy-lift micro drones captured smooth interior dealership dynamics flawlessly. REV and Epic Drone Tours bring true high-performance cinematic motion to luxury commercial sets.",
              name: "Kevin Ramirez",
              role: "Commercial Director, Pacific Motion",
              imageSrc: "https://img.b2bpic.net/free-photo/confident-african-american-businessman-brown-classic-jacket-isolated-dark-background_613910-6622.jpg?_wi=2",
              imageAlt: "Portrait of Commercial Director Kevin Ramirez"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="06 / LOGISTICS FAQ"
          title="Dealership production FAQs"
          items={[
            {
              title: "FAA Part 107 certification and airspace authorization?",
              description: "All commercial drone work is planned and executed with Part 107-certified pilots from REV Productions and Epic Drone Tours. Before production, we confirm pilot certificate currency, property permission, and local San Diego airspace authorizations. No flights over guests or moving vehicles."
            },
            {
              title: "How will dealership operations be protected?",
              description: "We schedule an estimated 5–6 hour low-traffic window to minimize disruption to staff and visiting clients, maintaining controlled camera movement at all times."
            },
            {
              title: "What is the delivery timeline for final deliverables?",
              description: "For Option 1 (Capture Only), native-resolution original footage is handed off within 2–3 business days. For Option 2 (Capture + Editing), the first cut master is delivered within 7–10 business days."
            },
            {
              title: "How are subtle wayfinding labels styled?",
              description: "Wayfinding labels appear briefly only at key decision points ('Guest Parking', 'Service', 'Coffee', 'Sales') using clean, minimalist typography matching official Porsche aesthetic guidelines."
            },
            {
              title: "What is included in the two revision rounds?",
              description: "Option 2 includes two consolidated rounds of client feedback to refine pacing, color correction, stabilization, and instrumental music placement before final master delivery."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="Confirm Guest Route & Target Window"
          fields={[
            {
              name: "name",
              label: "Dealership Representative",
              placeholder: "Your name and role",
              required: true
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              placeholder: "",
              required: true
            },
            {
              name: "target_window",
              label: "Preferred Filming Window",
              placeholder: "e.g. Late Dec 2026 / Early Jan 2027"
            },
            {
              name: "notes",
              label: "Production & Facility Notes",
              type: "textarea",
              placeholder: "Confirm guest route preference or specific facility access notes...",
              required: true
            }
          ]}
          servicesLabel="Select Proposal Version / Scope"
          services={[
            "Option 2: Capture + Editing ($7,500)",
            "Option 1: Video Capture Only ($5,000)",
            "Deliverables-Only Scope (No Price Points Displayed)",
            "Schedule Alignment Call",
            "Custom Scope Request"
          ]}
          button={{
            text: "Schedule Call & Confirm Window"
          }}
          successText="Proposal response received. We will align on dates shortly."
          sendingText="Submitting proposal response..."
          errorText="Failed to send. Please try again."
        />
      </div>
    </>
  );
}
