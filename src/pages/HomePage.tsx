import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import AboutStatementBand from "@/components/sections/about/AboutStatementBand";
import ServicesGhostList from "@/components/sections/features/ServicesGhostList";
import MetricsPhotoGrow from "@/components/sections/metrics/MetricsPhotoGrow";
import TestimonialPortraitQuote from "@/components/sections/testimonial/TestimonialPortraitQuote";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";

export default function HomePage() {
  return (
    <>
      <ModelStage
        shape="arcs"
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
        brand="Rev Productions"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="00 / Proposal"
          title="Precision motion at the speed of Porsche"
          description="Rev Productions captures dynamic automotive cinematic motion with custom high-speed FPV drones."
          primaryButton={{
            text: "Review proposal",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Explore services",
            href: "#services"
          }}
          scrollLabel="Scroll to discover"
          introDelay={1.7}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementBand" data-webild-section-id="AboutStatementBand-1" data-section="about" className="relative z-[45]">
        <AboutStatementBand
          tag="01 / Performance"
          title="We match Porsche vehicle dynamics with high-velocity aerial tracking past 90 mph without compromise."
          description="Rev Productions deploys custom FPV drone platforms engineered for low latency, 10-bit RAW capture, and precise dynamic alignment with Porsche performance models."
          button={{
            text: "See capabilities",
            href: "#services"
          }}
          visionTag="02 / Execution"
          items={[
            {
              title: "SPEED"
            },
            {
              title: "PRECISION"
            },
            {
              title: "LATENCY"
            }
          ]}
          line="✦ Engineered for Porsche speed."
        />
      </div>

      <div id="services" data-webild-section="ServicesGhostList" data-webild-section-id="ServicesGhostList-1" data-section="services" className="relative z-[45]">
        <ServicesGhostList
          tag="Capabilities"
          items={[
            {
              title: "FPV Cinematography",
              description: "Custom quadcopters carrying cinema glass for high-speed proximity tracking."
            },
            {
              title: "Chase Vehicles",
              description: "Gyro-stabilized arm systems mounted to pursuit vehicles for ground transitions."
            },
            {
              title: "Color & Mastering",
              description: "DaVinci color management pipelines calibrated for digital and broadcast deliverables.",
              button: {
                text: "Schedule shoot",
                href: "#contact"
              }
            }
          ]}
          description="Tailored aerial and ground production for luxury automotive reveals."
        />
      </div>

      <div id="metrics" data-webild-section="MetricsPhotoGrow" data-webild-section-id="MetricsPhotoGrow-1" data-section="metrics" className="relative z-[45]">
        <MetricsPhotoGrow
          tag="04 / SPECIFICATIONS"
          title="Engineered for zero downtime"
          imageSrc="https://img.b2bpic.net/free-photo/abstract-metallic-background-with-reflective-gradient_84443-86996.jpg"
          imageAlt="abstract metallic reflective background"
          items={[
            {
              value: 95,
              suffix: "mph",
              label: "Top tracking speed"
            },
            {
              value: 10,
              suffix: "bit",
              label: "RAW video stream"
            },
            {
              value: 15,
              suffix: "ms",
              label: "FPV feed latency"
            },
            {
              value: 100,
              suffix: "%",
              label: "Director feed sync"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPortraitQuote" data-webild-section-id="TestimonialPortraitQuote-1" data-section="testimonial" className="relative z-[45]">
        <TestimonialPortraitQuote
          label="Endorsements"
          title="Feedback from creative directors"
          items={[
            {
              quote: "Rev Productions delivered insane FPV drone tracking shots for our automotive shoot. The 10-bit RAW footage and precision framing at high speeds were unmatched.",
              name: "Jordan Hayes",
              role: "Executive Producer, Coastal Media",
              imageSrc: "https://img.b2bpic.net/free-photo/young-attractive-student-is-carrying-special-lamp-while-posing-photographer_613910-12972.jpg",
              imageAlt: "Young attractive student is carrying special lamp while posing for photographer."
            },
            {
              quote: "Working with Rev Productions on high-velocity commercial sets gives us complete confidence. Their zero-downtime workflow and real-time FPV feed made live monitoring seamless.",
              name: "Olivia Henderson",
              role: "Creative Director, Apex Visuals",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-woman-using-digital-tablet-home-office_329181-4278.jpg",
              imageAlt: "Smiling woman using digital tablet in home office \n"
            },
            {
              quote: "Their customized heavy-lift drones captured aggressive vehicle dynamics flawlessly. Rev Productions brings true high-performance cinematic motion to luxury commercial sets.",
              name: "Kevin Ramirez",
              role: "Commercial Director, Pacific Motion",
              imageSrc: "https://img.b2bpic.net/free-photo/confident-african-american-businessman-brown-classic-jacket-isolated-dark-background_613910-6622.jpg",
              imageAlt: "Confident African-American businessman in a brown classic jacket. Isolated on a dark background."
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="06 / LOGISTICS"
          title="Production logistics"
          items={[
            {
              title: "Restricted flight zones?",
              description: "We hold FAA Part 107 waivers, zero-altitude authorizations, and carry $5M aviation liability coverage for urban and closed-road shoots."
            },
            {
              title: "What is the turn timeline?",
              description: "Raw footage is offloaded and verified on set. Select color-graded cuts are delivered within 48 hours of wrap."
            },
            {
              title: "Ground and aerial motion?",
              description: "We coordinate ground cinema rigs and FPV air teams using a single director feed for matched lighting and color grading."
            },
            {
              title: "Live director feed latency?",
              description: "Our high-definition wireless monitoring system maintains sub-15ms FPV feed latency for real-time directorial oversight."
            },
            {
              title: "High-speed vehicle tracking?",
              description: "Custom heavy-lift FPV drones track dynamic cornering and straight-line acceleration up to 95 mph while recording 10-bit RAW video stream."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="Initiate Porsche Shoot"
          fields={[
            {
              name: "name",
              label: "Producer Name",
              placeholder: "Your name and title",
              required: true
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              placeholder: "hello@revproductions.com",
              required: true
            },
            {
              name: "dates",
              label: "Target Dates",
              placeholder: "Preferred production dates or track windows"
            },
            {
              name: "message",
              label: "Shot List Notes",
              type: "textarea",
              placeholder: "Share location scouter notes or specific requests",
              required: true
            }
          ]}
          servicesLabel="Production Focus"
          services={[
            "FPV Pursuit",
            "High-Speed Cinema",
            "Track Production",
            "Location Scouting"
          ]}
          button={{
            text: "Email Production"
          }}
          successText="Sent. Our team will review availability."
          sendingText="Sending proposal inquiry..."
          errorText="Failed to send. Please try again."
        />
      </div>
    </>
  );
}
