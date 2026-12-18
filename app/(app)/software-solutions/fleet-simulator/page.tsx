import type { Metadata } from "next";
import "./fleet-simulator.css";
import { FleetSimulatorContent } from "./_components/FleetSimulatorContent";
import { FleetSimulatorRuntime } from "./_components/FleetSimulatorRuntime";

const description =
  "Browser-based factory and warehouse simulation offered as an open web application for plant teams and partners. Run on any device with zero install and local CAD privacy.";

export const metadata: Metadata = {
  title: "simstudio | Factory & Warehouse Simulation Software | ANSCER",
  description,
  alternates: {
    canonical: "https://www.anscer.com/software-solutions/fleet-simulator",
  },
  openGraph: {
    type: "website",
    url: "https://www.anscer.com/software-solutions/fleet-simulator",
    title: "simstudio | Factory & Warehouse Simulation Software by ANSCER",
    description:
      "Simulate factory shop floors and warehouses on any device in your browser from AutoCAD DWG/DXF drawings. Zero installation and non-recoverable local CAD processing.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "ANSCER Robotics",
      url: "https://www.anscer.com/",
      address: [
        {
          "@type": "PostalAddress",
          streetAddress: "28B, 4th Main, Industrial Area, Bommasandra",
          addressLocality: "Bengaluru",
          postalCode: "560099",
          addressCountry: "IN",
        },
        {
          "@type": "PostalAddress",
          streetAddress: "400 Chisholm Pl",
          addressLocality: "Plano",
          addressRegion: "TX",
          postalCode: "75075",
          addressCountry: "US",
        },
      ],
    },
    {
      "@type": "SoftwareApplication",
      name: "simstudio",
      applicationCategory: "BusinessApplication",
      applicationSubCategory:
        "Factory & Warehouse Simulation and AMR/AGV Fleet Sizing Software",
      operatingSystem: "Web Browser",
      url: "https://simstudio.anscer.com/",
      creator: {
        "@type": "Organization",
        name: "ANSCER Robotics",
      },
      featureList: [
        "Open web application offered to plant teams and partners on any device with zero installation",
        "Opens large AutoCAD DWG, DXF, and raster floor drawings in browser memory with zero recoverable CAD on servers",
        "Easy point-and-click workflow built for anyone who can read a CAD layout",
        "Supports factory shop floors, line-side WIP, assembly loops, and warehouse dock staging",
        "VDA 5050 fleet export and read-only review sharing",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do we have to install software or buy a simulator license to use simstudio?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. simstudio is offered directly to ANSCER customers and partners as an open browser application rather than paid desktop software. Open it on any laptop or desktop with nothing to download or install.",
          },
        },
        {
          "@type": "Question",
          name: "Is our factory or warehouse CAD data protected and non-recoverable?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. simstudio opens AutoCAD DWG, DXF, and floor images solely inside your browser tab's local memory. Your CAD drawing never leaves your device, so no copy exists on external servers and no schematic data is recoverable after you close the tab. If you save a project to ANSCER Cloud to collaborate or share a read-only link, only your abstracted path network and flow counts are saved, and you can also work strictly with local .json files.",
          },
        },
        {
          "@type": "Question",
          name: "Is simstudio only for warehouses, or also for manufacturing shop floors?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It handles both factory shop floors and warehouses. Manufacturing teams model line-side replenishment, sequential assembly stations, goods elevators, and fast doors, while warehouse teams model block storage, dock staging, and trailer loading on the same floor map.",
          },
        },
        {
          "@type": "Question",
          name: "How does simstudio compare to legacy desktop factory and warehouse simulation tools?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Legacy desktop simulators require paid workstation licenses, weeks or months of setup, and dedicated simulation specialists. simstudio runs in any browser, opens large CAD drawings in seconds, and has an easy learning curve so anyone who can read a CAD layout and click pickup and drop spots can size an AMR or AGV fleet the same day.",
          },
        },
        {
          "@type": "Question",
          name: "Can we compare fixed-route AGVs and SLAM AMRs on the same floor layout?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Fixed-route AGVs fit steady high-throughput trunk lanes (such as AGV 100 up to 2 m/s), while SLAM AMRs adapt around dynamic traffic and shared bays. simstudio lets you compare AGV vs AMR fleet counts side by side or run a combined VDA 5050 fleet on one factory or warehouse layout.",
          },
        },
        {
          "@type": "Question",
          name: "Can we test narrow aisles, multi-floor lifts, and forklift or pedestrian crossings?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. simstudio checks drawn lane widths against each robot's loaded footprint and switches tight corridors to single-direction traffic automatically. You can model fast-acting PLC doors, goods lifts connecting multiple floors, speed zones, and randomized pedestrian or forklift crossings during shift changes.",
          },
        },
        {
          "@type": "Question",
          name: "Why use traffic simulation instead of static fleet sizing formulas or ROI spreadsheets?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Static formulas only average distance and speed, missing intersection jams, speed zones, charger waits, and unplanned delays. simstudio moves virtual robots across your layout step by step, separates availability spares from traffic buffers, and shows clear delay statistics.",
          },
        },
        {
          "@type": "Question",
          name: "How do operations, engineering, integrators, and clients review one run together?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Present simstudio live in full-screen mode, export a PDF summary and 15-column fleet Excel workbook, replay live site mission logs against your model, or send a password-protected read-only link so stakeholders inspect playback with paths locked against edits.",
          },
        },
        {
          "@type": "Question",
          name: "How do we open simstudio or request workspace onboarding?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Click Open app if your workspace is already active, or fill out the access form on this page with your facility scope. Our application engineering team sets up your workspace, walks through your first layout with your operations and engineering leads, and reviews the baseline run together.",
          },
        },
      ],
    },
  ],
};

export default function FleetSimulatorPage() {
  return (
    <main id="fleet-simulator-page" className="ss-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FleetSimulatorContent />
      <FleetSimulatorRuntime />
    </main>
  );
}
