import { imagePath } from "../../components/home/assets";

const homepagePath = `${imagePath}manufacturing-solutions/homepage/`;

export const heroImage = `${homepagePath}hero-banner.webp`;

export const materialFlowImage = `${homepagePath}overview.webp`;

export const challengesImage = `${homepagePath}remove-material-movement.webp`;

export const materialChallenges = [
  {
    title: "Production Line Delays",
    copy: "Late delivery of components, bins, and subassemblies can interrupt production flow and leave operators waiting for critical materials.",
  },
  {
    title: "Scrap & Waste Handling",
    copy: "Manual removal of scrap, rejected parts, and production waste can interrupt workflows while creating clutter and additional safety concerns.",
  },
  {
    title: "WIP Flow & Staging Bottlenecks",
    copy: "Uncoordinated movement of semi-finished parts between processes can create excess WIP, floor congestion, inventory mix-ups, and downstream delays.",
  },
  {
    title: "Forklift Traffic & Safety Risks",
    copy: "Heavy forklift movement and manual pallet handling in busy production areas increase congestion, collision risks, and workplace hazards.",
  },
  {
    title: "Machine Idle Time & Manual Handling",
    copy: "Repetitive loading, unloading, and material transfer consume operator time, create ergonomic strain, and leave machines underutilized.",
  },
];

export const robotTypes = [
  {
    title: "AMR",
    copy: "Autonomous mobile robot that navigates with onboard sensors and maps, rerouting around people and obstacles.",
  },
  {
    title: "AGV",
    copy: "Automated guided vehicle that follows defined paths or markers on fixed, repeatable routes.",
  },
  {
    title: "Pallet stacker",
    copy: "Autonomous forklift-type robot that lifts, moves and stacks pallets between floor, racks and docks.",
  },
];

// No manufacturing image was supplied for this section yet; reuses the warehouse one.
export const autonomousWorkflowsImage = `${imagePath}warehouse/section-4.png`;

export const workflowCapabilities = [
  {
    title: "Autonomous Material Movement",
    copy: "AMRs handle repetitive transport routes autonomously, keeping materials moving between critical process points without continuous manual intervention.",
  },
  {
    title: "Workflow Orchestration",
    copy: "Operational processes can be translated into executable workflows that coordinate how materials should move through different stages of an operation.",
  },
  {
    title: "Intelligent Fleet Management",
    copy: "Fleet management capabilities coordinate robotic missions, task allocation, traffic and movement across the facility.",
  },
  {
    title: "Integration With Existing Systems",
    copy: "Automation can work alongside warehouse and enterprise systems such as WMS, ERP and MES, helping connect robotic execution with existing operational processes.",
  },
  {
    title: "Flexible & Scalable Automation",
    copy: "Businesses can begin with specific high-value workflows and expand automation as their operational requirements evolve.",
  },
];

export const facilityFeatures = [
  {
    title: "No infrastructure change",
    copy: "No floor tape, magnetic strips or reflectors. Robots work within your existing layout.",
  },
  {
    title: "SLAM navigation",
    copy: "Natural-feature SLAM navigation with QR-assisted docking for precise pick-up and drop-off.",
  },
  {
    title: "REST APIs",
    copy: "Connect robot missions to ERP, MES and WMS through REST APIs.",
  },
  {
    title: "MQTT to PLCs",
    copy: "MQTT links robots to PLCs and equipment on the floor.",
  },
  {
    title: "VDA 5050",
    copy: "VDA 5050 support for interoperability with other fleets and fleet managers.",
  },
];

// No manufacturing floor-layout image was supplied yet; reuses the warehouse one.
export const manufacturingWorkflowMapImage = `${imagePath}warehouse/section-5.png`;

export type ManufacturingWorkflow = {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  copy: string;
  steps: string[];
  robots: { name: string; href: string }[];
  href: string;
};

const solutionsPath = "/manufacturing-solutions";
const arSeries = "/products/ar";
const arWith = (attachment: string) => ({
  name: `AR Series + ${attachment}`,
  href: arSeries,
});
const lbr500 = { name: "LBR 500", href: "/products/psr/lbr500" };
const psr2000 = { name: "PSR 2000", href: "/products/psr/psr2000" };
const psrG2g = { name: "PSR G2G", href: "/products/psr/psrg2g" };

// Recommended robots match the product portfolio on each solution page.
export const manufacturingWorkflows: ManufacturingWorkflow[] = [
  {
    id: "line-side-replenishment",
    label: "Line-side replenishment",
    title: "Line-Side Replenishment",
    subtitle: "Keep production supplied with the materials it needs",
    copy: "Deliver materials, components, totes, and subassemblies directly to assembly stations to maintain uninterrupted production.",
    steps: ["Facility", "Autonomous Transport", "Assembly Station"],
    robots: [
      arWith("Auto Tugger"),
      arWith("Manual Tugger"),
      arWith("Shelf Lifter"),
      lbr500,
    ],
    href: `${solutionsPath}/line-side-replenishment`,
  },
  {
    id: "finished-goods",
    label: "Finished goods movement",
    title: "Finished Goods Movement",
    subtitle: "Move completed products from production to their next destination",
    copy: "Transport completed products and pallets from end-of-line packaging to staging, quality inspection, storage, or dispatch areas.",
    steps: ["Production Line / Packaging", "Staging", "Warehouse"],
    robots: [
      arWith("Pallet Lifter"),
      arWith("Auto Tugger"),
      arWith("Manual Tugger"),
      psr2000,
    ],
    href: `${solutionsPath}/finished-goods`,
  },
  {
    id: "work-in-progress",
    label: "Work-in-progress transport",
    title: "Work-in-Progress Transport",
    subtitle: "Keep materials moving between production stages",
    copy: "Move partially completed components, bins, totes, or racks between assembly stages, machining cells, and testing buffers.",
    steps: ["Production Cell", "Autonomous Transport", "Next Stage / Buffer Zone"],
    robots: [arWith("Cobot"), arWith("Roller Conveyor"), arWith("Belt Conveyor")],
    href: `${solutionsPath}/work-in-progress`,
  },
  {
    id: "pallet-and-heavy-load-handling",
    label: "Pallet & Heavy Load handling",
    title: "Pallet & Heavy Load Handling",
    subtitle: "Automate pallet movement across production and storage areas",
    copy: "Automate heavy material, raw component, and heavy pallet transport between storage, production, and staging zones.",
    steps: ["Storage / Inbound", "Transport", "Production / Staging Area"],
    robots: [
      arWith("Pallet Lifter"),
      psrG2g,
      { name: "PSR 1000R", href: "/products/psr/psr1000r" },
      psr2000,
      { name: "PLR 1000 e", href: "/products" },
      { name: "GPR 1000", href: "/products/psr/gpr1000" },
    ],
    href: `${solutionsPath}/pallet-and-heavy-load-handling`,
  },
  {
    id: "machine-tending",
    label: "Machine tending",
    title: "Machine Tending",
    subtitle: "Keep machines supplied and production cycles moving",
    copy: "Automate loading raw materials into CNC machines, presses, or molding systems and unloading finished parts using cobot arms.",
    steps: [
      "Staging / Storage",
      "Cell Transport",
      "Automated Cobot Loading / Unloading",
      "Next Process",
    ],
    robots: [arWith("Cobot")],
    href: `${solutionsPath}/machine-tending`,
  },
  {
    id: "waste-and-scrap-handling",
    label: "Waste & scrap handling",
    title: "Waste & Scrap Handling",
    subtitle: "Move production waste away from work areas automatically",
    copy: "Collect scrap bins, industrial waste, and rejected parts from production lines and convey them to disposal or recycling zones.",
    steps: [
      "Production Machine",
      "Automatic Load",
      "Transport",
      "Disposal / Recycling Conveyor",
    ],
    robots: [
      arWith("Shelf Lifter"),
      psrG2g,
      { name: "ATR 1000", href: "/products/ar/atr1000" },
    ],
    href: `${solutionsPath}/waste-and-scrap-handling`,
  },
];

export const operationalValueImage = `${homepagePath}turn-manufacturing-automation.webp`;

/** Item shown open on load; the design expands "Maximize Equipment Utilization". */
export const operationalValueDefaultIndex = 1;

export const operationalValueItems = [
  {
    // TODO(copy): warehouse body carried over until manufacturing copy is supplied.
    title: "Improve Material Flow",
    copy: "Automate repetitive movements between operational areas to support a more continuous and coordinated flow of materials.",
  },
  {
    title: "Maximize Equipment Utilization",
    copy: "Eliminate machine idle time by automating parts loading/unloading and line replenishment cycles.",
  },
  {
    title: "Enhance Workplace Safety",
    copy: "Reduce forklift traffic and heavy manual lifting in high-density worker areas, decreasing collision and strain risks.",
  },
  {
    title: "Establish Predictable Cycle Times",
    copy: "Standardize material delivery intervals to maintain consistent process execution and lean manufacturing standards.",
  },
  {
    title: "Optimize Floor & Storage Space",
    copy: "Prevent material overstocking at workstations by implementing just-in-time delivery workflows.",
  },
  {
    title: "Reallocate Labor to High-Value Tasks",
    copy: "Transition operators from manual transport duties to skilled manufacturing and quality control activities.",
  },
];

const industriesPath = `${homepagePath}industries/`;

export const manufacturingIndustries = [
  {
    title: "Manufacturing",
    copy: "Autonomous robots automate line-side replenishment, WIP transport, machine tending, pallet handling, finished-goods movement, and waste handling. These workflows reduce material delays and manual handling while keeping production lines supplied.",
    image: `${industriesPath}manufacturing.jpg`,
    imageAlt: "Technician assembling machined parts at a manufacturing workstation",
    href: "/industries/manufacturing",
    featured: true,
  },
  {
    title: "Automotive",
    copy: "Support component movement, line-side delivery, work-in-progress transportation and finished-goods movement. Line-side delivery and work-in-progress workflows keep production stations supplied between stages.",
    image: `${industriesPath}automotive.jpg`,
    imageAlt: "Robotic arms welding a car body on an automotive assembly line",
    href: "/industries/automotive",
  },
  {
    title: "Electrical & Electronics",
    copy: "Automate the movement of components, cartons and finished products across warehouse and production environments. Line-side delivery and end-of-line movement workflows connect storage, production and shipping.",
    image: `${industriesPath}electricals-and-electronics.jpg`,
    imageAlt: "Circuit boards moving through an automated electronics production line",
    href: "/industries/electrical-electronics",
  },
  {
    title: "FMCG",
    copy: "Supports line-side replenishment, WIP transport, machine tending, pallet handling, finished-goods movement, and waste handling. These workflows reduce bottlenecks and manual tasks.",
    image: `${industriesPath}fmcg.webp`,
    imageAlt: "FMCG warehouse with racks of packaged consumer goods and staged pallets",
    href: "/industries/fmcg",
  },
  {
    title: "Food & Beverage",
    copy: "Enable consistent material flow through material replenishment, WIP transfer, pallet handling, and waste transport, reducing manual handling across production areas.",
    image: `${industriesPath}food-and-beverage.jpg`,
    imageAlt: "Bottles of juice moving along a bottling line conveyor",
    href: "/industries/food-and-beverage",
  },
];

export const operationFitImage = `${homepagePath}build-manufacturing-automation.webp`;

export const operationFitPillars = [
  {
    title: "Workflow-led automation",
    copy: "Start with the production challenge and material flow, then identify the right automation approach.",
  },
  {
    title: "Flexible robotic solutions",
    copy: "Select robotic solutions based on payload, material type, movement requirements and operating environment.",
  },
  {
    title: "Integrated software ecosystem",
    copy: "Combine robotic execution, fleet management and workflow orchestration within a connected automation architecture.",
  },
  {
    title: "Production workflow integration",
    copy: "Connect robotic movement with machines, workstations, conveyors and operational systems where required.",
  },
  {
    title: "Scalable automation",
    copy: "Automate one workflow, then progressively expand autonomous movement across the manufacturing operation",
  },
  {
    title: "Industrial-ready approach",
    copy: "ANSCER develops automation around real manufacturing environments, operational requirements and changing production needs.",
  },
];

export const caseStudies = {
  title: "See How Automation Solves Real Material Movement Challenges",
  // Enable once a /case-studies listing page exists.
  // viewAll: { label: "View all case studies", href: "/case-studies" },
};

// The design lists these same questions; manufacturing-specific FAQs are pending.
export const manufacturingFaqs = [
  {
    question: "What warehouse workflows can ANSCER automate?",
    answer:
      "ANSCER automates repetitive material movement across the warehouse, including case picking, put away, cross docking, line-side delivery, end-of-line movement, work-in-progress movement and point-to-point transfer between defined zones.",
  },
  {
    question: "Which robot is suitable for my warehouse?",
    answer:
      "It depends on what you move and how. AMRs suit cases, cartons and trolleys on changing routes, pallet stackers lift and move pallets between floor, racks and docks, and AGVs run fixed, repeatable routes. Our team assesses your materials, layout and workflows to recommend the right configuration.",
  },
  {
    question: "Can ANSCER integrate with our WMS?",
    answer:
      "Yes. Robot missions connect to WMS, ERP and MES platforms through REST APIs, so tasks can be generated by your existing systems and status is reported back. MQTT links robots to PLCs and floor equipment, and VDA 5050 support enables interoperability with other fleets.",
  },
  {
    question: "Can automation work with our existing facility?",
    answer:
      "Yes. ANSCER robots use natural-feature SLAM navigation with QR-assisted docking, so they work within your existing layout without floor tape, magnetic strips or reflectors.",
  },
  {
    question: "Can the solution scale as operations grow?",
    answer:
      "Yes. You can begin with specific high-value workflows and add robots, workflows and zones as requirements evolve. Fleet management coordinates missions, task allocation and traffic as the fleet grows.",
  },
  {
    question: "Which workflows should we automate first?",
    answer:
      "Start with repetitive, high-frequency movements on predictable routes, where manual transport ties up skilled staff. ANSCER's workflow-led assessment identifies where autonomous material movement creates the greatest operational value in your facility.",
  },
];
