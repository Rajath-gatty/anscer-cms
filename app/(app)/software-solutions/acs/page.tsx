import type { Metadata } from "next";
import "./acs.css";
import { AcsContent } from "./_components/AcsContent";
import { AcsRuntime } from "./_components/AcsRuntime";

const description =
  "ANSCER Control System (ACS): one modular platform that orchestrates AMRs, AGVs, production equipment and MES/WMS/ERP from material request to confirmed delivery. Book a demo.";

export const metadata: Metadata = {
  title: "ANSCER Control System (ACS) | ANSCER Robotics",
  description,
  alternates: { canonical: "https://www.anscer.com/software-solutions/acs" },
  openGraph: {
    type: "website",
    url: "https://www.anscer.com/software-solutions/acs",
    title: "ANSCER Control System (ACS)",
    description:
      "One modular platform that orchestrates AMRs, AGVs, production equipment and MES/WMS/ERP from material request to confirmed delivery.",
  },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "ANSCER Control System (ACS)",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "Web browser",
        "url": "https://www.anscer.com/software-solutions/acs",
        "publisher": {
          "@type": "Organization",
          "name": "ANSCER Robotics",
          "url": "https://www.anscer.com"
        },
        "description": "Centralized, modular industrial automation platform that orchestrates AMRs, AGVs, production equipment and enterprise systems."
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How is ACS different from ANSCER FMS?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The ANSCER Fleet Management System is the foundation of ACS. It handles robot allocation, routing, traffic, charging and interoperability. ACS adds ten modules on top for transport orders, materials, workflows, equipment, zones, exceptions, host integration, transfer verification, dashboards and analytics."
            }
          },
          {
            "@type": "Question",
            "name": "Can ACS control robots from other manufacturers?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. ACS runs heterogeneous fleets of AMRs and AGVs, including third-party robots through supported standard interfaces such as VDA 5050."
            }
          },
          {
            "@type": "Question",
            "name": "Which business systems does ACS connect to?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Host Integration connects ACS to MES, WMS, ERP and MCS through supported communication interfaces. Requests come in and status and completion go back automatically."
            }
          },
          {
            "@type": "Question",
            "name": "Which equipment can ACS coordinate?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Production machines, conveyors, lifts, shuttles, automatic doors and other automation equipment, through the Equipment Manager. PIO Monitoring verifies each load handover."
            }
          },
          {
            "@type": "Question",
            "name": "Do we need custom software for our processes?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Usually not. The Workflow Engine and business application layer let customer-specific workflows, material handling rules and storage buffers be configured, which keeps custom development to a minimum."
            }
          },
          {
            "@type": "Question",
            "name": "Does anything need to be installed on operator PCs?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. The interface is web-based and works in any modern web browser."
            }
          }
        ]
      }
    ]
  };

export default function AcsPage() {
  return (
    <main id="acs-page" className="acs-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AcsContent />
      <AcsRuntime />
    </main>
  );
}
