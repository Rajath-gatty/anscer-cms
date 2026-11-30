import { imagePath } from "../../components/home/assets";

const homepagePath = `${imagePath}warehouse-solutions/homepage/`;
const autonomousPath = `${homepagePath}autonomous-workflows/`;
const valuePath = `${homepagePath}measurable-operational-value/`;

export const heroImage = `${homepagePath}hero-banner.webp`;

export const materialFlowImage = `${homepagePath}overview.webp`;

export const challengesImage = `${homepagePath}overcome-the-material-movement-challenges.webp`;

export const materialChallenges = [
  {
    title: "Repetitive Material Movement",
    copy: "Employees spend significant time transporting pallets, cartons, containers and other materials between predefined locations instead of focusing on higher-value operational activities.",
  },
  {
    title: "Increasing Operational Demands",
    copy: "Growing order volumes and material movement requirements put additional pressure on existing processes and workforce capacity.",
  },
  {
    title: "Inconsistent Material Flow",
    copy: "Manual transportation makes it difficult to maintain predictable movement between warehouse zones, particularly when activity levels fluctuate.",
  },
  {
    title: "Resource Utilization",
    copy: "When skilled warehouse personnel are continuously occupied with repetitive transportation, the workforce is not deployed where it delivers the greatest operational value.",
  },
  {
    title: "Scaling Operations",
    copy: "As warehouse requirements change, businesses need automation that adapts to new workflows, volumes and operational conditions rather than relying on rigid systems.",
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

export const workflowCapabilities = [
  {
    title: "Autonomous Material Movement",
    image: {
      src: `${autonomousPath}autonomous-material-movement.webp`,
      alt: "ANSCER PSR 2000 robots carrying pallets of cartons between warehouse racks",
    },
    copy: "ANSCER robotic solutions can automate repetitive transportation between defined operational locations, reducing the need for manual movement.",
  },
  {
    title: "Workflow Orchestration",
    image: {
      src: `${autonomousPath}workflow-orchestration.webp`,
      alt: "Operator building a process flow on a desktop screen beside an ANSCER robot",
    },
    copy: "Operational processes can be translated into executable workflows that coordinate how materials should move through different stages of an operation.",
  },
  {
    title: "Intelligent Fleet Management",
    image: {
      src: `${autonomousPath}intelligent-fleet-management.webp`,
      alt: "Operator monitoring an ANSCER robot fleet on a tablet in a warehouse",
    },
    copy: "Fleet management capabilities coordinate robotic missions, task allocation, traffic and movement across the facility.",
  },
  {
    title: "Integration With Existing Systems",
    image: {
      src: `${autonomousPath}integration-with-existing-systems.webp`,
      alt: "ANSCER robot connected to WMS, ERP and MES systems through the fleet management system",
    },
    copy: "Automation can work alongside warehouse and enterprise systems such as WMS, ERP and MES, helping connect robotic execution with existing operational processes.",
  },
  {
    title: "Flexible & Scalable Automation",
    image: {
      src: `${autonomousPath}flexible-and-scalable.webp`,
      alt: "3D layout of a warehouse with ANSCER robots working across several zones",
    },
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

export const warehouseWorkflowMapImage = `${imagePath}warehouse/section-5.png`;

export type WarehouseWorkflow = {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  copy: string;
  steps: string[];
  robots: { name: string; href: string }[];
  href: string;
};

const solutionsPath = "/warehouse-solutions";
const arSeries = "/products/ar";
const arWith = (attachment: string) => ({
  name: `AR Series + ${attachment}`,
  href: arSeries,
});
const psrG2g = { name: "PSR G2G", href: "/products/psr/psrg2g" };
const psr2000 = { name: "PSR 2000", href: "/products/psr/psr2000" };
const psr1000r = { name: "PSR 1000R", href: "/products/psr/psr1000r" };
const psr2000r = { name: "PSR 2000R", href: "/products/psr/psr2000r" };
const lbr500 = { name: "LBR 500", href: "/products/psr/lbr500" };
const atr1000 = { name: "ATR 1000", href: "/products/ar/atr1000" };
const gpr1000 = { name: "GPR 1000", href: "/products/psr/gpr1000" };
const plr1000e = { name: "PLR 1000 e", href: "/products" };
const agv100 = { name: "AGV 100", href: "/products/agv/agv100" };

export const warehouseWorkflows: WarehouseWorkflow[] = [
  {
    id: "case-picking",
    label: "Case Picking",
    title: "Case Picking",
    subtitle: "Automate the movement of full cases and cartons",
    copy: "Move picked cases between picking, staging, replenishment and shipping areas without relying entirely on manual transportation.",
    steps: ["Pick", "Transport", "Staging / Shipping / Replenishment"],
    robots: [
      arWith("Shelf Lifter"),
      arWith("Unit Load"),
      lbr500,
      plr1000e,
      gpr1000,
    ],
    href: `${solutionsPath}/case-picking`,
  },
  {
    id: "put-away",
    label: "Put Away",
    title: "Put Away",
    subtitle: "Automate the movement of received goods into storage",
    copy: "Move received goods from inbound areas to designated storage locations while supporting a more consistent put-away process.",
    steps: ["Receiving", "Storage Assignment", "Transport", "Storage"],
    robots: [
      psrG2g,
      psr2000,
      psr1000r,
      psr2000r,
      { name: "AR 1250 + Shelf Lifter", href: "/products/ar/ar1250" },
    ],
    href: `${solutionsPath}/put-away`,
  },
  {
    id: "cross-docking",
    label: "Cross Docking",
    title: "Cross Docking",
    subtitle: "Move incoming goods directly toward outbound shipments",
    copy: "Automate the movement of goods from inbound areas toward outbound shipments with minimal or no long-term storage.",
    steps: ["Inbound", "Transfer", "Outbound"],
    robots: [psrG2g, psr2000, psr1000r, psr2000r],
    href: `${solutionsPath}/cross-docking`,
  },
  {
    id: "line-side-delivery",
    label: "Line-Side Delivery",
    title: "Line-Side Delivery",
    subtitle: "Deliver the right materials to production at the right time",
    copy: "Automate the movement of materials, components and subassemblies from warehouse or storage areas directly to production lines or workstations.",
    steps: ["Storage", "Transport", "Production Line / Workstation"],
    robots: [
      lbr500,
      arWith("Shelf Lifter"),
      arWith("CLT"),
      psrG2g,
      plr1000e,
      atr1000,
      gpr1000,
    ],
    href: `${solutionsPath}/line-side-delivery`,
  },
  {
    id: "end-of-line",
    label: "End-of-Line Movement",
    title: "End-of-Line Movement",
    subtitle: "Move finished goods from production toward their next destination",
    copy: "Automate the movement of finished goods from production or packaging lines toward staging, inspection, storage, shipping or cross-docking areas.",
    steps: ["Production / Packaging", "Staging / Inspection", "Storage / Shipping"],
    robots: [
      psrG2g,
      psr2000,
      psr1000r,
      psr2000r,
      gpr1000,
      arWith("Pallet Lifter"),
    ],
    href: `${solutionsPath}/end-of-line-movement`,
  },
  {
    id: "work-in-progress",
    label: "Work-in-Progress Movement",
    title: "Work-in-Progress Movement",
    subtitle: "Keep materials moving between production stages",
    copy: "Automate the transportation of semi-finished goods, components and materials between production stages, workstations, assembly areas and processing locations.",
    steps: ["Production Stage", "Autonomous Transfer", "Next Stage"],
    robots: [
      lbr500,
      arWith("Manual Tugger"),
      arWith("Auto Tugger"),
      arWith("Shelf Lifter"),
      atr1000,
      arWith("Roller Conveyor"),
      arWith("Belt Conveyor"),
      arWith("Cobot"),
    ],
    href: `${solutionsPath}/work-in-progress`,
  },
  {
    id: "point-to-point",
    label: "Point-to-Point Transfer",
    title: "Point-to-Point Transfer",
    subtitle: "Automate repetitive movement between defined locations",
    copy: "Move materials, components, pallets, carts or finished goods directly between defined locations such as storage, staging, inspection, packaging and shipping areas.",
    steps: ["Source", "Autonomous Transport", "Destination"],
    robots: [agv100, arWith("Belt Conveyor"), psrG2g, atr1000],
    href: `${solutionsPath}/point-to-point-movement`,
  },
];

export const operationalValueItems = [
  {
    title: "Improve Material Flow",
    image: {
      src: `${valuePath}improve-material-flow.webp`,
      alt: "ANSCER AR 250 and PSR 2000 robots moving pallets through a warehouse",
    },
    copy: "Automate repetitive movements between operational areas to support a more continuous and coordinated flow of materials.",
  },
  {
    title: "Reduce Repetitive Manual Work",
    image: {
      src: `${valuePath}reduce-repetitive-manual-work.webp`,
      alt: "Warehouse staff working at monitors while an ANSCER PSR 2000 moves a pallet",
    },
    copy: "Move routine transportation activities to autonomous systems, allowing warehouse teams to focus on activities that require greater human focus.",
  },
  {
    title: "Improve Operational Consistency",
    image: {
      src: `${valuePath}improve-operational-consistency.webp`,
      alt: "Operator reviewing a 3D warehouse layout on a monitor",
    },
    copy: "Create predictable workflows for recurring material movements across defined warehouse processes.",
  },
  {
    title: "Support Higher Operational Demands",
    image: {
      src: `${valuePath}support-higher-operational-demands.webp`,
      alt: "Operator monitoring ANSCER fleet status on a live dashboard",
    },
    copy: "Automation can help operations handle changing movement requirements without relying solely on additional manual transportation resources.",
  },
  {
    title: "Scale With Your Operation",
    image: {
      src: `${valuePath}scale-with-your-operation.webp`,
      alt: "3D layout of a facility with receiving, storage, picking, production and shipping zones",
    },
    copy: "Expand automation from individual workflows to broader material movement as warehouse requirements grow.",
  },
];

const industriesPath = `${imagePath}warehouse/section-7/`;

export const warehouseIndustries = [
  {
    title: "Warehousing & 3PL",
    copy: "Automate the repetitive movement associated with storage, picking, staging, cross docking and outbound operations. Case picking, put away, cross docking and point-to-point transfer run as autonomous workflows between defined zones.",
    image: `${industriesPath}3pl.jpg`,
    imageAlt: "High-bay warehouse racking stocked with palletised goods",
    href: "/industries/warehousing-3pl",
    featured: true,
  },
  {
    title: "Automotive",
    copy: "Support component movement, line-side delivery, work-in-progress transportation and finished-goods movement. Line-side delivery and work-in-progress workflows keep production stations supplied between stages.",
    image: `${industriesPath}automotive.jpg`,
    imageAlt: "Robotic arms working on an automotive assembly line",
    href: "/industries/automotive",
  },
  {
    title: "Electrical & Electronics",
    copy: "Automate the movement of components, cartons and finished products across warehouse and production environments. Line-side delivery and end-of-line movement workflows connect storage, production and shipping.",
    image: `${industriesPath}electrical.png`,
    imageAlt: "Circuit boards moving along an electronics production line",
    href: "/industries/electrical-electronics",
  },
  {
    title: "Pharmaceuticals",
    copy: "Support controlled and consistent material movement between relevant operational areas. Put away and point-to-point transfer workflows run on defined routes between zones.",
    image: `${industriesPath}pharma.jpg`,
    imageAlt: "Medicine bottles on a pharmaceutical packaging conveyor",
    href: "/industries/pharmaceuticals",
  },
  {
    title: "White Goods",
    copy: "Automate material movement across appliance manufacturing operations, thus reducing production delay and bottlenecks while maintaining a continuous flow across production unit.",
    image: `${industriesPath}white-goods.jpg`,
    imageAlt: "Robotic arm assembling appliance components",
    href: "/industries/white-goods",
  },
];

export const operationFitImage = `${homepagePath}build-warehouse-automation.webp`;

export const operationFitPillars = [
  {
    title: "Solution-Led Approach",
    copy: "Start with the operational challenge and workflow, then identify the appropriate automation strategy.",
  },
  {
    title: "Modular Robotics",
    copy: "Select and configure robotic solutions based on payload, material type and movement requirements.",
  },
  {
    title: "Intelligent Software",
    copy: "Coordinate robots, missions, workflows and fleet operations through an integrated software ecosystem.",
  },
  {
    title: "Integration",
    copy: "Connect automation with existing operational and enterprise systems where required.",
  },
  {
    title: "Scalability",
    copy: "Start with individual workflows and progressively expand automation across the operation.",
  },
  {
    title: "Global Capability",
    copy: "ANSCER develops automation solutions designed for modern industrial and warehouse environments globally.",
  },
];

export const caseStudies = {
  title: "See How Automation Solves Real Material Movement Challenges",
  // Enable once a /case-studies listing page exists.
  // viewAll: { label: "View all case studies", href: "/case-studies" },
};

export const warehouseFaqs = [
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
