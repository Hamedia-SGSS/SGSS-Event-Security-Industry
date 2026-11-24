import Image from "next/image";
import styles from "./page.module.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PreFooterCTA } from "@/components/PreFooterCTA";
import { ShieldIcon, type ShieldIconName } from "@/components/ShieldIcon";

// Reusable icons for situations and fits
const situations: { icon: ShieldIconName; title: string; desc: string }[] = [
  { icon: "ticket", title: "Entry Control", desc: "Managing check-in lines, verifying tickets or invitations, and checking credentials at entrance points." },
  { icon: "crowd", title: "Crowd Management", desc: "Monitoring guest movement, preventing bottlenecks, and ensuring safe crowd flow throughout the venue." },
  { icon: "car", title: "Parking Lot Monitoring", desc: "Patrolling parking areas and structures to prevent vehicle break-ins, theft, and traffic congestion." },
  { icon: "vip", title: "VIP Protection", desc: "Securing green rooms, private lounges, and stage areas to shield VIP guests and performers." },
  { icon: "truck", title: "Vendor Access Control", desc: "Verifying credentials, overseeing load-ins/load-outs, and managing delivery traffic at designated gates." },
  { icon: "alcohol", title: "Alcohol-Related Issues", desc: "De-escalating guest behavior, verifying IDs, and managing intoxication or rowdiness professionally." },
  { icon: "disputes", title: "Guest Disputes", desc: "Defusing disagreements and verbal disputes politely and quickly before they disrupt other guests." },
  { icon: "bag", title: "Bag Check Support", desc: "Assisting at checkpoints with bag inspections, metal detectors, and screening for restricted items." },
  { icon: "alert", title: "Emergency Response", desc: "Coordinating with medical or local emergency response teams and executing evacuation plans if required." },
  { icon: "dispersal", title: "Post-Event Crowd Dispersal", desc: "Guiding guests safely toward exits, rideshare zones, public transit, and parking areas as the event wraps up." },
];

const properties: { icon: ShieldIconName; label: string }[] = [
  { icon: "briefcase", label: "Corporate Events" },
  { icon: "home", label: "Private Events" },
  { icon: "mic", label: "Concerts" },
  { icon: "festival", label: "Festivals" },
  { icon: "sports", label: "Sporting Events" },
  { icon: "community", label: "Community Events" },
  { icon: "redcarpet", label: "Red Carpet Events" },
  { icon: "fundraiser", label: "Fundraisers" },
  { icon: "convention", label: "Conventions" },
  { icon: "tent", label: "Temporary Venues" },
];

const coverageOptions = [
  { service: "Large-Scale Public Events", schedule: "Scalable Officers", desc: "Perimeter security, crowd management, entry checkpoints, and incident response for concerts, festivals, and sporting events." },
  { service: "Corporate & Convention Security", schedule: "Professional Fit", desc: "Access control, badge checking, VIP zones, and asset protection for business conferences and expos." },
  { service: "Private & VIP Gatherings", schedule: "Discreet Guarding", desc: "Discreet guest verification, close protection, backstage security, and red carpet perimeter monitoring." },
  { service: "Temporary & Outdoor Venues", schedule: "Flexible Setup", desc: "Equipment watch, overnight patrol, gate monitoring, and emergency response planning for temporary structures." },
];

export default function EventSecurityPage() {
  return (
    <main className={styles.main}>
      {/* ===== NAVBAR ===== */}
      <Navbar />

      {/* ===== SECTION 1: HERO ===== */}
      <section className={styles.hero} id="hero">
        <div className={styles.heroBg}>
          <Image
            src="https://cms.secureguardservices.com/wp-content/uploads/2026/09/evnt1.png"
            alt="Secure Guard event security officers on duty at venue"
            fill
            className={styles.heroBgImg}
            priority
            quality={90}
          />
          <div className={styles.heroOverlay} />
        </div>
        <div className={`container ${styles.heroWrapper}`}>
          <div className={styles.heroContent}>
            <div className={styles.heroBadge} id="hero-badge">
              <span className={styles.heroBadgeDot} />
              Event Security Services
            </div>
            <h1 className={styles.heroTitle} id="hero-title">
              Keep Guests, Staff, Vendors, <span className={styles.heroTitleAccent}>and Event Operations Safe From Start to Finish</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Secure Guard provides scalable event security solutions. Manage entrances, monitor crowds, protect restricted areas, and respond to incidents without interrupting the guest experience.
            </p>
            <div className={styles.heroCtas}>
              <a 
                href="https://www.secureguardservices.com/contact" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.btnPrimary} 
                id="hero-cta-primary"
              >
                Request a Free Quote
              </a>
              <a 
                href="#solution" 
                className={styles.btnOutline} 
                id="hero-cta-secondary"
              >
                Explore Solutions
              </a>
            </div>
          </div>
        </div>
        <div className={styles.heroScroll} aria-hidden="true">
          <span className={styles.heroScrollDot} />
        </div>
      </section>

      {/* ===== SECTION 2: REAL-LIFE PROBLEM ===== */}
      <section className={styles.whySection} id="problem">
        <div className="container">
          <div className={styles.whyGrid}>
            <div className={styles.whyText}>
              <span className={styles.sectionTag}>Real-Life Problem</span>
              <h2 className={styles.sectionTitle}>
                Coordinating Safety in a <span className={styles.titleAccent}>Dynamic Event Environment</span>
              </h2>
              <p className={styles.bodyText}>
                Events bring together guests, staff, vendors, parking activity, entry lines, equipment, alcohol service, VIP areas, and crowd movement. Even well-planned events can face unexpected incidents.
              </p>
              <p className={styles.bodyText}>
                Clients need security that can help manage entrances, monitor crowd behavior, protect restricted areas, respond to incidents, and support the event team without interrupting the guest experience.
              </p>
            </div>
            <div className={styles.whyCards}>
              {(
                [
                  { icon: "ticket", title: "Access & Entrances", desc: "Managing lines, ticket checking, and bag screening to prevent unauthorized entry." },
                  { icon: "crowd", title: "Crowd Pressures", desc: "Handling large crowds, preventing bottlenecks, and ensuring safe flow near stages and exits." },
                  { icon: "vip", title: "Restricted Access", desc: "Securing backstage, vendor load-in docks, and VIP lounges from general access." },
                  { icon: "alert", title: "Unexpected Incidents", desc: "Quickly resolving guest disputes, alcohol-related issues, or medical emergencies." },
                ] as { icon: ShieldIconName; title: string; desc: string }[]
              ).map((c) => (
                <div key={c.title} className={styles.whyCard}>
                  <div className={styles.whyCardIconWrapper}>
                    <ShieldIcon name={c.icon} size={38} className={styles.whyCardIcon} />
                  </div>
                  <div className={styles.whyCardContent}>
                    <h3 className={styles.whyCardTitle}>{c.title}</h3>
                    <p className={styles.whyCardDesc}>{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 3: SECURE GUARD SOLUTION ===== */}
      <section className={styles.addonSection} id="solution">
        <div className="container">
          <div className={styles.addonGrid}>
            <div className={styles.addonImageCol}>
              <Image 
                src="https://cms.secureguardservices.com/wp-content/uploads/2026/09/evnt2.png" 
                alt="Secure Guard event security officer monitoring access control at a premium event venue" 
                width={600} 
                height={500} 
                className={styles.addonImage} 
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div className={styles.addonContent}>
              <span className={styles.sectionTag}>Secure Guard Solution</span>
              <h2 className={styles.sectionTitle}>
                Event Security Officers & <span className={styles.titleAccent}>Crowd Management Support</span>
              </h2>
              <p className={styles.bodyText}>
                Secure Guard provides event security officers for access control, crowd monitoring, parking support, VIP areas, vendor areas, guest assistance, incident response, and post-event crowd movement.
              </p>
              <p className={styles.bodyText}>
                Coverage can be scaled based on event size, venue layout, guest count, and risk level. Our trained officers focus on de-escalation, professional assistance, and quick response, keeping your event running smoothly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 4: CUSTOMIZABLE COVERAGE (TOWER SECTION APPROACH) ===== */}
      <section className={styles.towerSection} id="coverage">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTagLight}>Customizable Coverage</span>
            <h2 className={styles.sectionTitleLight}>
              Scalable Security Presence <span className={styles.titleAccentGold}>for Any Event Size</span>
            </h2>
          </div>
          <p className={styles.bodyTextCenteredLight}>
            Our security plans scale fluidly based on your event size, venue layout, expected guest count, and specific risk levels. We provide optimal protection that aligns with your operational flow.
          </p>

          {/* Coverage Options Table */}
          <div className={styles.tableWrapper} id="coverage-table">
            <table className={styles.pricingTable}>
              <thead>
                <tr>
                  <th>Coverage Scope</th>
                  <th>Staffing Scale</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {coverageOptions.map((row) => (
                  <tr key={row.service}>
                    <td className={styles.tdComponent}>{row.service}</td>
                    <td>
                      <span className={styles.badgeOptional}>{row.schedule}</span>
                    </td>
                    <td className={styles.tdDesc}>{row.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ===== SECTION 5: WHAT THIS MEANS FOR THE CLIENT ===== */}
      <section className={styles.opsSection} id="benefits">
        <div className="container">
          <div className={styles.opsGrid}>
            <div className={styles.opsText}>
              <span className={styles.sectionTagLight}>Client Value</span>
              <h2 className={styles.sectionTitleLight}>
                What This Means <span className={styles.titleAccentGold}>for the Client</span>
              </h2>
              <p className={styles.bodyTextLight}>
                Deploying Secure Guard means peace of mind for event organizers. We manage security details, entries, and unexpected incidents so your team can focus on producing a memorable event.
              </p>
            </div>
            <div className={styles.opsFeatures}>
              {[
                "Better guest safety and event flow",
                "Visible security presence",
                "Support for entry points and restricted areas",
                "Reduced pressure on event staff",
                "Faster response to incidents",
                "Documented activity and reports",
                "Flexible staffing for small or large events",
              ].map((benefit, idx) => (
                <div key={idx} className={styles.opsFeatureItem}>
                  <span className={styles.opsFeatureIcon}>
                    <ShieldIcon name="check" size={26} />
                  </span>
                  <span className={styles.opsFeatureLabel}>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 6: COMMON SITUATIONS ===== */}
      <section className={styles.addonSectionAlt} id="situations">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Field Expertise</span>
            <h2 className={styles.sectionTitle}>
              Common Event Security <span className={styles.titleAccent}>Situations We Handle</span>
            </h2>
          </div>
          <div className={styles.situationsGrid}>
            {situations.map((sit, index) => (
              <div key={index} className={styles.situationCard}>
                <div className={styles.situationHeader}>
                  <span className={styles.situationIcon}>
                    <ShieldIcon name={sit.icon} size={38} />
                  </span>
                  <h3 className={styles.situationTitle}>{sit.title}</h3>
                </div>
                <p className={styles.situationDesc}>{sit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 7: BEST FIT FOR ===== */}
      <section className={`${styles.gallerySection} ${styles.bestFitSection}`} id="best-fit">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTagLight}>Best Fit For</span>
            <h2 className={styles.sectionTitleLight}>
              Venues & Events We <span className={styles.titleAccentGold}>Secure & Support</span>
            </h2>
            <p className={styles.sectionSubtextLight}>
              From high-profile corporate conventions to sprawling outdoor festivals and intimate private gatherings, we adapt to any setting.
            </p>
          </div>
          <div className={styles.propertiesGrid}>
            {properties.map((prop, idx) => (
              <div key={idx} className={styles.propertyCard}>
                <div className={styles.propertyIcon}>
                  <ShieldIcon name={prop.icon} size={42} />
                </div>
                <span className={styles.propertyLabel}>{prop.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRE-FOOTER CTA ===== */}
      <PreFooterCTA />

      {/* ===== FOOTER ===== */}
      <Footer />
    </main>
  );
}
