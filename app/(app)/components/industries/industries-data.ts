import { imagePath } from "../home/assets";

export type IndustryImage = {
  src: string;
  alt: string;
};

export type IndustryStat = {
  value: string;
  label: string;
};

/** A paragraph, or a bullet list whose items start with a bold `term`. */
export type IndustryFaqBlock =
  | string
  | { list: { term: string; detail: string }[] };

/** Plain text, or paragraphs and bullet lists rendered in order. */
export type IndustryFaqAnswer = string | IndustryFaqBlock[];

/** Keys into `industryWorkflows`; each industry picks the tabs it shows. */
export type IndustryWorkflowId =
  | "case-picking"
  | "put-away"
  | "cross-docking"
  | "line-side-delivery"
  | "end-of-line"
  | "work-in-progress"
  | "machine-tending"
  | "point-to-point"
  | "kitting-sequencing"
  | "pallet-handling"
  | "line-side-replenishment"
  | "line-side-material-replenishment"
  | "finished-goods"
  | "waste-scrap"
  | "wip-transport";

export type IndustryWorkflow = {
  label: string;
  title: string;
  subtitle: string;
  copy: string;
  steps: string[];
  robots: { name: string; href: string }[];
  href: string;
};

export type IndustryData = {
  /** Also the value case studies are tagged with in the CMS (`industries` field). */
  slug: string;
  hero: {
    title: string;
    copy: string;
    image: IndustryImage;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    stats?: IndustryStat[];
  };
  /** Bento: first half of `items` sits left of the image, second half right. */
  benefits: {
    title: string;
    intro: string;
    image: IndustryImage;
    items: { title: string; copy: string }[];
  };
  workflows: {
    title: string;
    intro: string;
    /** Floor-map illustration shown beside the active workflow. */
    image: IndustryImage;
    items: IndustryWorkflowId[];
  };
  capabilities: {
    title: string;
    intro: string;
    /**
     * Each item shows a muted looping `video` or an `image` (video wins).
     * Items with neither keep showing the last media that was shown.
     */
    items: { title: string; copy: string; image?: IndustryImage; video?: string }[];
  };
  caseStudies: {
    title: string;
    viewAll?: { label: string; href: string };
  };
  faq: {
    title: string;
    items: { question: string; answer: IndustryFaqAnswer }[];
  };
  cta: {
    title: string;
    copy: string;
    label: string;
    href: string;
  };
};

/**
 * Page data as authored: hero is required, every later section is optional so a
 * page can ship before its full design is ready. Missing sections are not rendered.
 */
export type IndustryPageData = Pick<IndustryData, "slug" | "hero"> &
  Partial<Omit<IndustryData, "slug" | "hero">>;

const industriesPath = `${imagePath}industries/`;
const automotivePath = `${industriesPath}automotive-industry/`;
const fmcgPath = `${industriesPath}fmcg/`;
const foodBeveragePath = `${industriesPath}food-and-beverages/`;
const manufacturingPath = `${industriesPath}manufacturing/`;
const threePlPath = `${industriesPath}3pl/`;
const electronicsPath = `${industriesPath}electronics-industry/`;
const pharmaPath = `${industriesPath}pharmaceutical-industry/`;
const whiteGoodsPath = `${industriesPath}white-goods/`;

/** Capability clips shot for the FMCG page, reused on other industry pages. */
const capabilityVideos = {
  flexiblePlatform: `${fmcgPath}automation/flexible-amr-platform.mp4`,
  fleetOperations: `${fmcgPath}automation/intelligent-fleet-operations.mp4`,
  continuousOperation: `${fmcgPath}automation/continuous-autonomous-operation.mp4`,
  navigation: `${fmcgPath}automation/versatile-navigation-systems.mp4`,
  precisionMovement: `${fmcgPath}automation/precision-material-movement.mp4`,
  industrialSafe: `${fmcgPath}automation/industrial-ready-safe.mp4`,
};

const workflowMapImage: IndustryImage = {
  src: `${imagePath}warehouse/section-5.png`,
  alt: "Top-down floor map of a facility with an autonomous mobile robot moving between racks and stations",
};

const sharedStats: IndustryStat[] = [
  { value: "50+", label: "Warehouse Deployments" },
  { value: "60+", label: "Manufacturing Deployments" },
  { value: "100+", label: "AMRs Installed" },
];

const arSeries = "/products/ar";
const psr2000 = { name: "PSR 2000", href: "/products/psr/psr2000" };
const psr1000r = { name: "PSR 1000R", href: "/products/psr/psr1000r" };
const lbr500 = { name: "LBR 500", href: "/products/psr/lbr500" };
const arRollerConveyor = { name: "AR Series + Roller Conveyor", href: arSeries };
const arBeltConveyor = { name: "AR Series + Belt Conveyor", href: arSeries };
const arShelfLifter = { name: "AR Series + Shelf Lifter", href: arSeries };

const endOfLine: IndustryWorkflow = {
  label: "End-of-Line Movement",
  title: "End-of-Line Movement",
  subtitle: "Move finished goods from production toward their next destination",
  copy: "Automate the movement of finished goods from production or packaging lines toward staging, inspection, storage, shipping or cross-docking areas.",
  steps: ["Production / Packaging", "Staging / Inspection", "Storage / Shipping"],
  robots: [psr2000],
  href: "/warehouse-solutions/end-of-line-movement",
};

const workInProgress: IndustryWorkflow = {
  label: "Work-in-Progress Movement",
  title: "Work-in-Progress Movement",
  subtitle: "Keep materials moving between production stages",
  copy: "Automate the transportation of semi-finished goods, components and materials between production stages, workstations, assembly areas and processing locations.",
  steps: ["Production Stage", "Autonomous Transfer", "Next Stage"],
  robots: [lbr500],
  href: "/warehouse-solutions/work-in-progress",
};

// DRAFT COPY: not in the design yet; confirm with the content team.
const lineSideReplenishment: IndustryWorkflow = {
  label: "Line-Side Replenishment",
  title: "Line-Side Replenishment",
  subtitle: "Keep packaging and production lines stocked",
  copy: "Automate the delivery of raw materials, packaging and consumables from storage to production and packing lines, and return empties for the next cycle.",
  steps: ["Storage", "Transport", "Production / Packing Line"],
  robots: [lbr500, arShelfLifter, arRollerConveyor],
  href: "/warehouse-solutions/line-side-delivery",
};

/** Every workflow tab an industry page can show. */
export const industryWorkflows: Record<IndustryWorkflowId, IndustryWorkflow> = {
  "case-picking": {
    label: "Case Picking",
    title: "Case Picking",
    subtitle: "Automate the movement of full cases and cartons",
    copy: "Move picked cases between picking, staging, replenishment and shipping areas without relying entirely on manual transportation.",
    steps: ["Pick", "Transport", "Staging / Shipping / Replenishment"],
    robots: [arRollerConveyor, arBeltConveyor],
    href: "/warehouse-solutions/case-picking",
  },
  "put-away": {
    label: "Put Away",
    title: "Put Away",
    subtitle: "Automate the movement of received goods into storage",
    copy: "Move received goods from inbound areas to designated storage locations while supporting a more consistent put-away process.",
    steps: ["Receiving", "Storage Assignment", "Transport", "Storage"],
    robots: [psr2000],
    href: "/warehouse-solutions/put-away",
  },
  "cross-docking": {
    label: "Cross Docking",
    title: "Cross Docking",
    subtitle: "Move incoming goods directly toward outbound shipments",
    copy: "Automate the movement of goods from inbound areas toward outbound shipments with minimal or no long-term storage.",
    steps: ["Inbound", "Transfer", "Outbound"],
    robots: [{ name: "PSR G2G", href: "/products/psr/psrg2g" }],
    href: "/warehouse-solutions/cross-docking",
  },
  "line-side-delivery": {
    label: "Line-Side Delivery",
    title: "Line-Side Delivery",
    subtitle: "Deliver the right materials to production at the right time",
    copy: "Automate the movement of materials, components and subassemblies from warehouse or storage areas directly to production lines or workstations.",
    steps: ["Storage", "Transport", "Production Line / Workstation"],
    robots: [
      lbr500,
      arShelfLifter,
      { name: "AR 250 + CLT", href: "/products/ar/ar250" },
    ],
    href: "/warehouse-solutions/line-side-delivery",
  },
  "end-of-line": endOfLine,
  "finished-goods": {
    ...endOfLine,
    label: "Finished Goods Movement",
    title: "Finished Goods Movement",
  },
  "work-in-progress": workInProgress,
  "wip-transport": {
    ...workInProgress,
    label: "Work-in-Progress (WIP) Transport",
    title: "Work-in-Progress (WIP) Transport",
  },
  // DRAFT COPY: not in the design yet; confirm with the content team.
  "machine-tending": {
    label: "Machine tending",
    title: "Machine Tending",
    subtitle: "Keep machines loaded without manual trips",
    copy: "Deliver raw parts to machines and carry machined components away to the next process, so operators spend less time walking material between cells.",
    steps: ["Storage", "Machine / Cell", "Next Process"],
    robots: [arRollerConveyor, arShelfLifter],
    href: "/contact-us",
  },
  "point-to-point": {
    label: "Point-to-Point Transfer",
    title: "Point-to-Point Transfer",
    subtitle: "Automate repetitive movement between defined locations",
    copy: "Move materials, components, pallets, carts or finished goods directly between defined locations such as storage, staging, inspection, packaging and shipping areas.",
    steps: ["Source", "Autonomous Transport", "Destination"],
    robots: [arRollerConveyor, arBeltConveyor],
    href: "/warehouse-solutions/point-to-point-movement",
  },
  // DRAFT COPY: not in the design yet; confirm with the content team.
  "kitting-sequencing": {
    label: "Kitting & Sequencing",
    title: "Kitting & Sequencing",
    subtitle: "Deliver complete kits in the order the line needs them",
    copy: "Move prepared kits and sequenced parts from kitting areas to assembly stations, matching the build order and returning empty carriers for the next cycle.",
    steps: ["Kitting Area", "Transport", "Assembly Station"],
    robots: [lbr500, arShelfLifter],
    href: "/contact-us",
  },
  // DRAFT COPY: not in the design yet; confirm with the content team.
  "pallet-handling": {
    label: "Pallet Handling",
    title: "Pallet Handling",
    subtitle: "Move full pallets without forklift trips",
    copy: "Automate the movement of pallets between receiving, storage, production, staging and dispatch areas, reducing forklift traffic in busy aisles.",
    steps: ["Pickup", "Autonomous Transport", "Drop-off"],
    robots: [psr2000, psr1000r],
    href: "/contact-us",
  },
  "line-side-replenishment": lineSideReplenishment,
  "line-side-material-replenishment": {
    ...lineSideReplenishment,
    label: "Line-Side Material Replenishment",
    title: "Line-Side Material Replenishment",
  },
  // DRAFT COPY: not in the design yet; confirm with the content team.
  "waste-scrap": {
    label: "Waste and Scrap Handling",
    title: "Waste and Scrap Handling",
    subtitle: "Clear waste and scrap from the line automatically",
    copy: "Automate the collection of scrap, offcuts, rejects and packaging waste from production areas to recycling, disposal or rework zones, keeping workstations clear.",
    steps: ["Production Area", "Autonomous Transport", "Recycling / Disposal"],
    robots: [psr1000r, arRollerConveyor],
    href: "/contact-us",
  },
};

export const industries = {
  automotive: {
    slug: "automotive",
    hero: {
      title: "Keep Automotive Production Moving With Autonomous Material Transport",
      copy: "Streamline material flow, reduce manual handling, and maximise production efficiency with ANSCER AMRs and AGVs.",
      image: {
        src: `${automotivePath}hero.webp`,
        alt: "ANSCER PLR 1000 autonomous pallet robot on the floor of an automotive assembly plant",
      },
      primaryCta: { label: "Talk to an expert", href: "/contact-us" },
      secondaryCta: { label: "Explore", href: "#benefits" },
      stats: sharedStats,
    },
    benefits: {
      title: "What ANSCER brings to your automotive operation",
      intro:
        "ANSCER brings autonomous material movement, precise navigation, and coordinated workflows together to support faster, safer, and more adaptable automotive operations.",
      image: {
        src: `${automotivePath}overview.webp`,
        alt: "ANSCER AR 250 autonomous mobile robot in front of a car body on an automotive assembly line",
      },
      items: [
        {
          title: "Keep production supplied without constant manual movement",
          copy: "Automate repetitive transport between warehouses, storage areas, workstations, and production lines.",
        },
        {
          title: "Adapt automation as your operation changes",
          copy: "AMRs can navigate changing environments without the fixed tracks and infrastructure required by traditional automation.",
        },
        {
          title: "Handle different loads with one scalable platform",
          copy: "Choose the appropriate AMR and configuration based on payload, movement type, and application requirements.",
        },
        {
          title: "Reduce dependency on forklifts and manual transport",
          copy: "Move kits, pallets, racks, totes, bins, and components autonomously through defined workflows.",
        },
        {
          title: "Connect warehouse and production workflows",
          copy: "Coordinate movement across storage, kitting, production, staging, and dispatch through autonomous workflows.",
        },
        {
          title: "Keep material flow coordinated",
          copy: "Fleet-level orchestration helps assign, coordinate, and optimize tasks across multiple AMRs.",
        },
      ],
    },
    workflows: {
      title: "Autonomous workflows for every stage of production",
      intro:
        "From case picking and line-side delivery to docking, kitting, and finished-goods movement, ANSCER AMRs connect repetitive material-handling workflows across warehouses, production areas, and assembly lines.",
      image: workflowMapImage,
      items: [
        "case-picking",
        "put-away",
        "line-side-delivery",
        "end-of-line",
        "work-in-progress",
        "machine-tending",
        "point-to-point",
        "kitting-sequencing",
      ],
    },
    capabilities: {
      title: "Automation That Adapts To The Way Your Operation Moves",
      intro:
        "From navigation and docking to fleet coordination, charging, safety, and multi-application support, ANSCER AMRs are built to fit into real industrial workflows and evolve with your operation.",
      items: [
        {
          title: "Flexible AMR Platform",
          copy: "A modular AMR platform with interchangeable top modules, allowing the same robotic base to be configured for different material-handling requirements.",
          image: {
            src: `${automotivePath}automation/automation-1.webp`,
            alt: "ANSCER AR series robots fitted with roller conveyor, lifter and robotic arm top modules",
          },
        },
        // DRAFT COPY below: the design only has copy for the first item.
        {
          title: "Intelligent Fleet Operations",
          copy: "Fleet management assigns tasks, manages traffic, and coordinates multiple AMRs so every robot works toward the same production schedule.",
          image: {
            src: `${automotivePath}automation/automation-2.webp`,
            alt: "Operator monitoring ANSCER robots on a tablet while a robot carries a pallet of cartons",
          },
        },
        {
          title: "Precision Material Movement",
          copy: "Accurate docking and positioning let AMRs pick up and drop off pallets, racks, and carts at stations, conveyors, and storage locations.",
          image: {
            src: `${automotivePath}automation/automation-3.webp`,
            alt: "ANSCER robot docking under a pallet stand loaded with wrapped goods",
          },
        },
        {
          title: "Industrial-Ready & Safe",
          copy: "Built for busy shop floors, with obstacle detection, safety-rated sensing, and speed control that let robots work alongside people and forklifts.",
          image: {
            src: `${automotivePath}automation/automation-4.webp`,
            alt: "Worker pushing a trolley beside an ANSCER robot carrying a pallet",
          },
        },
        {
          title: "Continuous Autonomous Operation",
          copy: "Opportunity and automatic charging keep robots available across shifts, with fleet software scheduling charging around production demand.",
        },
        {
          title: "Versatile Navigation Systems",
          copy: "Natural-feature and marker-based navigation let AMRs work in changing layouts without fixed tracks, floor tape, or major infrastructure changes.",
        },
      ],
    },
    caseStudies: {
      title: "See How Automation Solves Real Material Movement Challenges",
    },
    faq: {
      title: "FAQ",
      items: [
        {
          question:
            "What automotive material-handling workflows can ANSCER AMRs automate?",
          answer:
            "ANSCER AMRs and AGVs can support workflows such as putaway, case picking, kitting and sequencing, line-side delivery, cross-docking, point-to-point movement, end-of-line movement, work-in-progress movement, and machine tending.",
        },
        {
          question: "What types of containers can ANSCER AMRs transport?",
          answer:
            "Depending on the AMR and top-module configuration, ANSCER solutions can support pallets, racks, trolleys, totes, bins, components, and other industrial materials.",
        },
        {
          question: "Can ANSCER AMRs operate alongside people?",
          answer:
            "ANSCER AMRs are designed with industrial safety features to support operation around people and equipment, including a 360° safety architecture and PLd Cat 3 compliance.",
        },
        {
          question:
            "Can ANSCER AMRs integrate with existing warehouse and production systems?",
          answer:
            "ANSCER AMRs can be integrated into broader automation environments, including fleet coordination and VDA 5050 integration support, depending on the application and system architecture.",
        },
        {
          question: "How do ANSCER AMRs navigate automotive facilities?",
          answer:
            "ANSCER AMRs use autonomous navigation technologies to move through dynamic industrial environments without requiring fixed tracks.",
        },
        {
          question: "Can the system scale as production requirements increase?",
          answer:
            "Yes. AMR fleets can be expanded as operational requirements grow, allowing automation to scale alongside production and material-flow requirements.",
        },
        {
          question: "How are AMRs charged?",
          answer:
            "ANSCER AMRs support autonomous charging to enable extended operation with reduced manual intervention.",
        },
        {
          question: "How do I choose the right AMR for my automotive operation?",
          answer:
            "The appropriate AMR and configuration depend on factors such as payload, material type, production layout, travel routes, handover points, workflow requirements, and the required method of material handling.",
        },
      ],
    },
    cta: {
      title: "Your production flow is unique. Your AMR solution should be too.",
      copy: "ANSCER solutions can be configured around your payloads, material types, production layout, storage systems, travel routes, handover points, and workflow requirements.",
      label: "Talk to an expert",
      href: "/contact-us",
    },
  },
  fmcg: {
    slug: "fmcg",
    hero: {
      title: "Keep FMCG Operations Moving with Autonomous Material Transport",
      copy: "Automate high-volume material movement, accelerate fulfillment and replenishment, and keep products flowing across warehouses and production facilities with ANSCER AMRs and AGVs.",
      image: {
        src: `${fmcgPath}hero-banner.webp`,
        alt: "ANSCER PSR 1000R autonomous pallet robot in an FMCG warehouse aisle lined with racks of packaged goods",
      },
      primaryCta: { label: "Talk to an expert", href: "/contact-us" },
      secondaryCta: { label: "Explore", href: "#benefits" },
      stats: sharedStats,
    },
    benefits: {
      title: "What ANSCER brings to your FMCG operation",
      intro:
        "ANSCER robots help FMCG facilities improve throughput, traceability of material, reduce manual handling, and keep products and materials moving efficiently across warehouses, production areas, and fulfillment operations.",
      image: {
        src: `${fmcgPath}overview.webp`,
        alt: "ANSCER AR 250 autonomous mobile robot beside a beverage bottling line in an FMCG plant",
      },
      items: [
        {
          title: "Improve warehouse and production throughput",
          copy: "Automate high-volume material movement to keep products and materials flowing efficiently across warehouses and production areas.",
        },
        {
          title: "Reduce manual handling and forklift traffic",
          copy: "Automate the movement of pallets, cartons, bins, racks, and other materials to reduce manual handling and forklift traffic across the facility.",
        },
        {
          title: "Accelerate order fulfillment and replenishment",
          copy: "Move products and materials efficiently between storage, production, picking, and fulfillment areas to help reduce delays and keep orders moving.",
        },
        {
          title: "Minimize operational downtime and transport delays",
          copy: "Automate repetitive transport tasks to reduce delays in material movement and help maintain continuous warehouse and production operations.",
        },
        {
          title: "Improve workplace safety in high-traffic environments",
          copy: "Reduce unnecessary manual transport and forklift movement in busy warehouse and production areas to support safer material-handling operations.",
        },
        {
          title: "Improve material traceability and visibility",
          copy: "Track material movement across warehouses to gain real-time visibility into material location, movement history, and delivery status.",
        },
      ],
    },
    workflows: {
      title: "Autonomous workflows for FMCG operations",
      intro:
        "ANSCER AMRs support repetitive material-handling and fulfillment workflows across warehouses, production areas, and operational zones, helping move materials between key stages of daily operations.",
      image: workflowMapImage,
      items: [
        "put-away",
        "cross-docking",
        "case-picking",
        "pallet-handling",
        "line-side-replenishment",
      ],
    },
    capabilities: {
      title: "Automation that adapts to your FMCG material flow",
      intro:
        "From autonomous navigation and precision docking to charging and fleet coordination, ANSCER AMRs are designed to support fast-moving and high-volume material-handling operations.",
      items: [
        {
          title: "Flexible AMR Platform",
          copy: "A modular AMR platform supporting multiple material-handling applications, including line-side replenishment, conveyor integration, tugging, lifting, warehouse transport, and goods movement.",
          video: capabilityVideos.flexiblePlatform,
        },
        // DRAFT COPY below: the design only has copy for the first item.
        {
          title: "Intelligent Fleet Operations",
          copy: "Fleet management assigns tasks, manages traffic, and coordinates multiple AMRs so high-volume orders and replenishment keep moving on schedule.",
          video: capabilityVideos.fleetOperations,
        },
        {
          title: "Continuous Autonomous Operation",
          copy: "Opportunity and automatic charging keep robots available across shifts, with fleet software scheduling charging around peak demand.",
          video: capabilityVideos.continuousOperation,
        },
        {
          title: "Versatile Navigation Systems",
          copy: "Natural-feature and marker-based navigation let AMRs work in changing warehouse layouts without fixed tracks, floor tape, or major infrastructure changes.",
          video: capabilityVideos.navigation,
        },
        {
          title: "Precision Material Movement",
          copy: "Accurate docking and positioning let AMRs pick up and drop off pallets, racks, and cartons at conveyors, stations, and storage locations.",
          video: capabilityVideos.precisionMovement,
        },
        {
          title: "Industrial-Ready & Safe",
          copy: "Built for busy facilities, with obstacle detection, safety-rated sensing, and speed control that let robots work alongside people and forklifts.",
          video: capabilityVideos.industrialSafe,
        },
        {
          title: "Seamless WMS Integration",
          copy: "Connect ANSCER fleets to your WMS, ERP, and conveyor controls so transport tasks are created, tracked, and closed automatically within existing processes.",
        },
      ],
    },
    caseStudies: {
      title: "See How Automation Solves Real Material Movement Challenges",
    },
    faq: {
      title: "FAQ",
      items: [
        {
          question: "What are AMRs used for in FMCG facilities?",
          answer:
            "AMRs can be used for pallet transport, replenishment, warehouse movement, order consolidation, conveyor interfacing, dispatch movement, and other repetitive material-handling applications.",
        },
        {
          question: "Can ANSCER AMRs support high-volume FMCG operations?",
          answer:
            "Yes. ANSCER AMRs are designed for continuous, high-frequency material movement and scalable fleet deployment.",
        },
        {
          question: "Can ANSCER AMRs operate without fixed infrastructure?",
          answer:
            "ANSCER AMRs use SLAM-based autonomous navigation and do not require fixed infrastructure or floor modifications, while ANSCER AGVs use QR code-based navigation, which requires QR code markers to be installed on the floor as part of the setup.",
        },
        {
          question: "Can ANSCER AMRs integrate with conveyors and warehouse systems?",
          answer:
            "Yes. ANSCER AMRs support conveyor interfacing, rack interaction, fleet management integration, and interoperability with industrial systems, depending on the application and system architecture.",
        },
        {
          question: "Are ANSCER AMRs suitable for pallet handling applications?",
          answer:
            "Yes. The PSR Series supports autonomous pallet transport, stacking, rack interfacing, and heavy-load handling operations.",
        },
        {
          question: "Which ANSCER AMRs are available for FMCG applications?",
          answer: [
            "The AR Series supports flexible material movement applications, while the PSR Series is designed for autonomous pallet handling.",
            "The AR Series includes:",
            {
              list: [
                { term: "AR250", detail: "Bin, tote, and light-load movement" },
                { term: "AR650", detail: "Conveyor interfacing and warehouse transport" },
                { term: "AR1250", detail: "Heavy-load and pallet transfer operations" },
                {
                  term: "ATR 1000",
                  detail: "Automated load orientation and station-to-station transfers",
                },
              ],
            },
            "The PSR Series includes:",
            {
              list: [
                {
                  term: "PSR G2G",
                  detail: "Ground-to-ground pallet transport for repetitive high-volume workflows",
                },
                {
                  term: "PSR 1000R",
                  detail: "Rack interfacing, pallet stacking, and conveyor interaction",
                },
                {
                  term: "PSR 2000R",
                  detail: "Rack interfacing, pallet stacking, and conveyor interaction",
                },
                {
                  term: "PSR 2000",
                  detail: "Heavy-duty pallet stacking and transport for loads up to 2000 kg",
                },
              ],
            },
          ],
        },
        {
          question: "How do I choose the right AMR for my FMCG operation?",
          answer:
            "The appropriate AMR depends on factors such as payload, material type, facility layout, storage system, travel routes, handover points, throughput requirements, and material-handling requirements.",
        },
        {
          question: "Can ANSCER AMRs scale as FMCG operations grow?",
          answer:
            "Yes. AMR fleets can be expanded as material movement, fulfillment, and operational requirements increase.",
        },
      ],
    },
    cta: {
      title: "Your material flow is unique. Your AMR solution should be too.",
      copy: "ANSCER solutions can be configured around your payloads, material types, warehouse layout, storage systems, travel routes, handover points, throughput requirements, and fulfillment workflows.",
      label: "Talk to an expert",
      href: "/contact-us",
    },
  },
  "food-and-beverage": {
    slug: "food-and-beverage",
    hero: {
      title: "Keep Food & Beverage Operations Moving with Autonomous Movement",
      copy: "Automate repetitive material movement, improve operational efficiency, and keep materials flowing across warehouses, production areas, and dispatch with ANSCER AMRs.",
      image: {
        src: `${foodBeveragePath}hero-banner.webp`,
        alt: "ANSCER autonomous mobile robot with a conveyor top module beside a bottled-water production line",
      },
      primaryCta: { label: "Talk to an expert", href: "/contact-us" },
      secondaryCta: { label: "Explore", href: "#benefits" },
      stats: sharedStats,
    },
    benefits: {
      title: "What ANSCER brings to your food & beverage operation",
      intro:
        "ANSCER AMRs help food and beverage facilities improve throughput, reduce manual handling, and keep materials moving efficiently across warehouses, production areas, and dispatch operations.",
      image: {
        src: `${foodBeveragePath}overview.webp`,
        alt: "ANSCER PSR G2G autonomous pallet robot carrying a pallet of bottled juice in a beverage plant",
      },
      items: [
        {
          title: "Improve warehouse and production throughput",
          copy: "Automate repetitive material movement to keep goods flowing efficiently across warehouses, production areas, and operational zones.",
        },
        {
          title: "Reduce manual handling and forklift traffic",
          copy: "Automate the movement of pallets, cartons, bins, and other materials to reduce manual handling and forklift traffic across the facility.",
        },
        {
          title: "Accelerate replenishment and dispatch operations",
          copy: "Move materials efficiently between storage, production, staging, and dispatch areas to help reduce transport delays.",
        },
        {
          title: "Minimize operational downtime and transport delays",
          copy: "Automate repetitive transport tasks to reduce delays in material movement and help maintain continuous operational flow.",
        },
        {
          title: "Improve workplace safety in high-traffic environments",
          copy: "Reduce unnecessary manual transport and forklift movement in busy warehouse and production areas to support safer material-handling operations.",
        },
        {
          title: "Enable flexible automation without floor modifications",
          copy: "Use SLAM-based autonomous navigation to introduce automated material movement without requiring fixed tracks or major floor modifications.",
        },
      ],
    },
    workflows: {
      title: "Autonomous workflows for food & beverage operations",
      intro:
        "ANSCER AMRs support repetitive material-handling workflows across warehouses, production areas, storage zones, and dispatch operations. These workflows include moving materials between designated locations and supporting routine transfers.",
      image: workflowMapImage,
      items: ["case-picking", "put-away", "cross-docking", "point-to-point"],
    },
    capabilities: {
      title: "Automation that adapts to your material flow",
      intro:
        "From autonomous navigation and precision docking to charging, fleet coordination, and safety, ANSCER AMRs are designed to support flexible and scalable material-handling operations.",
      items: [
        {
          title: "Flexible AMR Platform",
          copy: "A modular AMR platform supporting multiple material-handling applications, including conveyor integration, tugging, lifting, warehouse transport, and goods movement.",
          video: capabilityVideos.flexiblePlatform,
        },
        // DRAFT COPY below: the design only has copy for the first item.
        {
          title: "Intelligent Fleet Operations",
          copy: "Fleet management assigns tasks, manages traffic, and coordinates multiple AMRs so materials keep moving between production, storage, and dispatch on schedule.",
          video: capabilityVideos.fleetOperations,
        },
        {
          title: "Continuous Autonomous Operation",
          copy: "Opportunity and automatic charging keep robots available across shifts, with fleet software scheduling charging around production demand.",
          video: capabilityVideos.continuousOperation,
        },
        {
          title: "Infrastructure-Free Navigation",
          copy: "SLAM-based navigation lets AMRs map and move through your facility without fixed tracks, floor tape, or major changes to the existing layout.",
          video: capabilityVideos.navigation,
        },
        {
          title: "Precision Material Movement",
          copy: "Accurate docking and positioning let AMRs pick up and drop off pallets, cartons, and bins at conveyors, stations, and storage locations.",
          video: capabilityVideos.precisionMovement,
        },
        {
          title: "Industrial-Ready & Safe",
          copy: "Built for busy facilities, with obstacle detection, safety-rated sensing, and speed control that let robots work alongside people and forklifts.",
          video: capabilityVideos.industrialSafe,
        },
      ],
    },
    caseStudies: {
      title: "See How Automation Solves Real Material Movement Challenges",
    },
    faq: {
      title: "FAQ",
      items: [
        {
          question: "What are AMRs used for in food & beverage facilities?",
          answer:
            "AMRs can be used for pallet transport, warehouse transfer, replenishment, case movement, dispatch operations, conveyor interfacing, and other repetitive material-handling applications.",
        },
        {
          question: "Can ANSCER AMRs support high-volume food & beverage operations?",
          answer:
            "Yes. ANSCER AMRs are designed for continuous, high-frequency material movement and scalable fleet deployment.",
        },
        {
          question: "Can ANSCER AMRs operate without fixed infrastructure?",
          answer:
            "Yes. ANSCER AMRs use SLAM-based autonomous navigation and do not require fixed tracks, magnetic tapes, or major floor modifications.",
        },
        {
          question: "Can ANSCER AMRs integrate with conveyors and warehouse systems?",
          answer:
            "Yes. ANSCER AMRs support conveyor interfacing, rack interaction, fleet management integration, and interoperability with industrial systems, depending on the application and system architecture.",
        },
        {
          question: "Are ANSCER AMRs suitable for pallet handling applications?",
          answer:
            "Yes. The PSR Series supports autonomous pallet transport, stacking, rack interfacing, and heavy-load handling applications.",
        },
        {
          question: "Which ANSCER AMRs are available for food & beverage applications?",
          answer: [
            "The AR Series supports flexible material movement applications, while the PSR Series is designed for autonomous pallet handling.",
            "The AR Series includes:",
            {
              list: [
                { term: "AR250", detail: "Bin, tote, and light-load movement" },
                { term: "AR650", detail: "Conveyor interfacing and warehouse transport" },
                { term: "AR1250", detail: "Heavy-load and pallet transfer" },
              ],
            },
            "The PSR Series includes:",
            {
              list: [
                { term: "PSR G2G", detail: "Ground-to-ground pallet transport" },
                {
                  term: "PSR 1000R",
                  detail: "Rack interfacing, pallet stacking, and conveyor interaction",
                },
                {
                  term: "PSR 2000",
                  detail: "Heavy-duty pallet stacking and transport for loads up to 2000 kg",
                },
              ],
            },
          ],
        },
        {
          question: "How do I choose the right AMR for my food & beverage operation?",
          answer:
            "The appropriate AMR depends on factors such as payload, material type, facility layout, storage system, travel routes, handover points, and material-handling requirements.",
        },
        {
          question: "Can ANSCER AMRs scale as operational requirements increase?",
          answer:
            "Yes. AMR fleets can be expanded as material movement requirements and operational demands grow.",
        },
      ],
    },
    cta: {
      title: "Your material flow is unique. Your AMR solution should be too.",
      copy: "ANSCER solutions can be configured around your payloads, material types, warehouse layout, storage systems, travel routes, handover points, and material-handling requirements.",
      label: "Talk to an expert",
      href: "/contact-us",
    },
  },
  manufacturing: {
    slug: "manufacturing",
    hero: {
      title: "Keep Manufacturing Moving. Automate Material Flow.",
      copy: "Automate repetitive material movement, improve production efficiency, and keep materials flowing across warehouses, storage areas, production lines, assembly areas, and dispatch with ANSCER AMRs.",
      image: {
        src: `${manufacturingPath}hero-banner.webp`,
        alt: "ANSCER TR 500 autonomous tugger robot on a machining shop floor beside racks of engine castings and CNC machines",
      },
      primaryCta: { label: "Talk to an expert", href: "/contact-us" },
      secondaryCta: { label: "Explore", href: "#benefits" },
      stats: sharedStats,
    },
    benefits: {
      title: "What ANSCER brings to your manufacturing operation",
      intro:
        "ANSCER AMRs help manufacturing facilities improve production efficiency, reduce manual handling, and maintain efficient material flow across production and warehouse environments.",
      image: {
        src: `${manufacturingPath}overview.webp`,
        alt: "ANSCER AR 250 robot with a collaborative robotic arm beside a conveyor of machined parts in a manufacturing plant",
      },
      items: [
        {
          title: "Improve production throughput and operational efficiency",
          copy: "Automate repetitive material movement to keep materials flowing efficiently across production lines, assembly areas and warehouses.",
        },
        {
          title: "Reduce manual handling and forklift traffic",
          copy: "Automate the movement of pallets, components, bins, racks, and other materials to reduce manual handling and forklift traffic across the facility.",
        },
        {
          title: "Minimize production downtime and transport delays",
          copy: "Automate repetitive transport tasks to reduce delays in material movement and help maintain a continuous flow of materials to production areas.",
        },
        {
          title: "Improve material flow across production and warehouse areas",
          copy: "Coordinate material movement between warehouses, production stations and storage areas to improve overall material-flow efficiency.",
        },
        {
          title: "Enhance workplace safety in high-traffic environments",
          copy: "Reduce unnecessary manual transport and forklift movement across busy production floors to support safer material-handling operations.",
        },
        {
          title: "Enable flexible automation without major floor modifications",
          copy: "Use SLAM-based autonomous navigation to introduce automated material movement without requiring fixed tracks or major floor modifications.",
        },
      ],
    },
    workflows: {
      title: "Autonomous workflows for manufacturing operations",
      intro:
        "ANSCER AMRs support repetitive material-handling workflows across production areas, warehouses, assembly stations, and other manufacturing environments.",
      image: workflowMapImage,
      items: [
        "line-side-material-replenishment",
        "finished-goods",
        "work-in-progress",
        "pallet-handling",
        "machine-tending",
        "waste-scrap",
      ],
    },
    capabilities: {
      title: "Automation that adapts to your manufacturing flow",
      intro:
        "ANSCER AMRs support flexible, scalable material handling in manufacturing, including navigation, docking, charging, coordination, and safety.",
      items: [
        {
          title: "Flexible AMR Platform",
          copy: "A modular AMR platform supporting multiple manufacturing material-handling applications, including conveyor integration, tugging, lifting, machine tending, warehouse transport, and goods movement.",
          video: capabilityVideos.flexiblePlatform,
        },
        // DRAFT COPY below: the design only has copy for the first item.
        {
          title: "Intelligent Fleet Operations",
          copy: "Fleet management assigns tasks, manages traffic, and coordinates multiple AMRs so materials reach production lines and assembly stations on schedule.",
          video: capabilityVideos.fleetOperations,
        },
        {
          title: "Continuous Autonomous Operation",
          copy: "Opportunity and automatic charging keep robots available across shifts, with fleet software scheduling charging around production demand.",
          video: capabilityVideos.continuousOperation,
        },
        {
          title: "Versatile Navigation Systems",
          copy: "Natural-feature and marker-based navigation let AMRs work in changing production layouts without fixed tracks, floor tape, or major infrastructure changes.",
          video: capabilityVideos.navigation,
        },
        {
          title: "Precision Material Movement",
          copy: "Accurate docking and positioning let AMRs pick up and drop off pallets, racks, and bins at machines, conveyors, workstations, and storage locations.",
          video: capabilityVideos.precisionMovement,
        },
        {
          title: "Industrial-Ready & Safe",
          copy: "Built for busy production floors, with obstacle detection, safety-rated sensing, and speed control that let robots work alongside people and forklifts.",
          video: capabilityVideos.industrialSafe,
        },
      ],
    },
    caseStudies: {
      title: "See How Automation Solves Real Material Movement Challenges",
    },
    faq: {
      title: "FAQ",
      items: [
        {
          question: "What are AMRs used for in manufacturing facilities?",
          answer:
            "AMRs can be used for line-side material replenishment, work-in-progress movement, pallet handling, machine tending, warehouse transfer, finished goods movement, and waste and scrap handling.",
        },
        {
          question: "Can ANSCER AMRs support continuous manufacturing operations?",
          answer:
            "Yes. ANSCER AMRs are designed for high-frequency, continuous material movement and scalable fleet deployment across manufacturing environments.",
        },
        {
          question: "Can ANSCER AMRs operate without fixed infrastructure?",
          answer:
            "ANSCER AMRs use SLAM-based autonomous navigation and do not require fixed infrastructure or floor modifications, while ANSCER AGVs use QR code-based navigation, which requires QR code markers to be installed on the floor as part of the setup.",
        },
        {
          question: "Can ANSCER AMRs integrate with production systems and conveyors?",
          answer:
            "Yes. ANSCER AMRs support conveyor interfacing, rack interaction, fleet management integration, and interoperability with industrial systems, depending on the application and system architecture.",
        },
        {
          question:
            "Are ANSCER AMRs suitable for pallet handling and heavy-load applications?",
          answer:
            "Yes. The PSR Series supports autonomous pallet transport, stacking, rack interfacing, and heavy-load handling operations.",
        },
        {
          question: "Which ANSCER AMRs are available for manufacturing applications?",
          answer: [
            "The AR Series supports flexible production and warehouse material movement, while the PSR Series is designed for autonomous pallet handling.",
            "The AR Series includes:",
            {
              list: [
                {
                  term: "AR250",
                  detail: "Light-load movement, component transport, and machine tending",
                },
                {
                  term: "AR650",
                  detail: "Production transfer, conveyor interfacing, and warehouse movement",
                },
                {
                  term: "AR1250",
                  detail: "Heavy-load transport, pallet movement, and finished goods transfer",
                },
              ],
            },
            "The PSR Series includes:",
            {
              list: [
                {
                  term: "PSR G2G",
                  detail: "Ground-to-ground pallet transport for repetitive manufacturing workflows",
                },
                {
                  term: "PSR 1000R",
                  detail: "Rack interfacing, pallet stacking, and conveyor interaction",
                },
                {
                  term: "PSR 2000",
                  detail: "Heavy-duty pallet stacking and transport for loads up to 2000 kg",
                },
              ],
            },
          ],
        },
        {
          question: "How do I choose the right AMR for my manufacturing operation?",
          answer:
            "The appropriate AMR depends on factors such as payload, material type, production layout, storage system, travel routes, handover points, and material-handling requirements.",
        },
        {
          question: "Can ANSCER AMRs scale as manufacturing requirements increase?",
          answer:
            "Yes. AMR fleets can be expanded as production requirements, material movement volumes, and operational demands grow.",
        },
      ],
    },
    cta: {
      title: "Your production flow is unique. Your AMR solution should be too.",
      copy: "ANSCER solutions can be configured around your payloads, material types, production layout, storage systems, travel routes, handover points, and material-flow requirements.",
      label: "Talk to an expert",
      href: "/contact-us",
    },
  },
  "warehousing-3pl": {
    slug: "warehousing-3pl",
    hero: {
      title: "Keep Your Logistics Moving. Automate Material Flow.",
      copy: "Automate repetitive material movement, improve warehouse efficiency, and keep orders and shipments moving across 3PL operations with ANSCER AMRs and AGVs.",
      image: {
        src: `${threePlPath}hero-banner.webp`,
        alt: "ANSCER PSR 2000 autonomous pallet robot in a 3PL warehouse beside racks of palletised cartons and a conveyor line",
      },
      primaryCta: { label: "Talk to an expert", href: "/contact-us" },
      secondaryCta: { label: "Explore", href: "#benefits" },
      stats: sharedStats,
    },
    benefits: {
      title: "What ANSCER brings to your 3PL operation",
      intro:
        "ANSCER AMRs help 3PL facilities improve warehouse throughput, reduce manual handling, and keep materials moving efficiently across storage, fulfillment, staging, and dispatch operations.",
      image: {
        src: `${threePlPath}overview.webp`,
        alt: "ANSCER AGV 100 autonomous robot on a warehouse floor in front of pallet racks and a conveyor",
      },
      items: [
        {
          title: "Improve warehouse throughput and operational efficiency",
          copy: "Automate repetitive material movement to keep pallets, cartons, bins, totes, and shipments moving efficiently across warehouse operations.",
        },
        {
          title: "Reduce manual handling and optimise buffer management",
          copy: "Automate pallet movement and use camera-based detection for accurate placement in available buffer zones, reducing manual handling and forklift traffic.",
        },
        {
          title: "Accelerate order fulfillment and dispatch operations",
          copy: "Move materials efficiently between storage, picking, staging, and dispatch areas to help reduce fulfillment and transport delays.",
        },
        {
          title: "Improve inventory and material flow accuracy",
          copy: "Enable consistent and repeatable material movement between defined warehouse locations to support efficient and accurate material flow.",
        },
        {
          title: "Minimize operational downtime and transport delays",
          copy: "Automate repetitive transport tasks to reduce movement delays and help maintain continuous warehouse and fulfillment operations.",
        },
        {
          title: "Improve workplace safety in high-traffic warehouse environments",
          copy: "Reduce unnecessary manual transport and forklift movement in busy warehouse and staging areas to support safer material-handling operations.",
        },
      ],
    },
    workflows: {
      title: "Autonomous workflows for 3PL operations",
      intro:
        "ANSCER AMRs support repetitive material-handling workflows across warehouses, fulfillment areas, storage zones, and dispatch operations. They help move materials between key work areas, supporting a more consistent flow.",
      image: workflowMapImage,
      items: ["case-picking", "put-away", "cross-docking", "point-to-point"],
    },
    capabilities: {
      title: "Automation that adapts to your warehouse",
      intro:
        "From autonomous navigation and precision docking to charging, fleet coordination, and safety, ANSCER AMRs are designed to support flexible and scalable warehouse and fulfillment operations.",
      items: [
        {
          title: "Flexible AMR Platform",
          copy: "A modular AMR platform supporting multiple warehouse and material-handling applications, including warehouse transport, conveyor integration, tugging, lifting, and goods movement.",
          video: capabilityVideos.flexiblePlatform,
        },
        // DRAFT COPY below: the design only has copy for the first item.
        {
          title: "Intelligent Fleet Operations",
          copy: "Fleet management assigns tasks, manages traffic, and coordinates multiple AMRs so orders, replenishment, and shipments keep moving on schedule.",
          video: capabilityVideos.fleetOperations,
        },
        {
          title: "Continuous Autonomous Operation",
          copy: "Opportunity and automatic charging keep robots available across shifts, with fleet software scheduling charging around peak fulfillment demand.",
          video: capabilityVideos.continuousOperation,
        },
        {
          title: "Precision Material Movement",
          copy: "Accurate docking and positioning let AMRs pick up and drop off pallets, cartons, and totes at conveyors, buffer zones, staging lanes, and storage locations.",
          video: capabilityVideos.precisionMovement,
        },
        {
          title: "Industrial-Ready & Safe",
          copy: "Built for busy warehouses, with obstacle detection, safety-rated sensing, and speed control that let robots work alongside people and forklifts.",
          video: capabilityVideos.industrialSafe,
        },
        {
          title: "Versatile Navigation Systems",
          copy: "Natural-feature and marker-based navigation let AMRs work in changing warehouse layouts without fixed tracks, floor tape, or major infrastructure changes.",
          video: capabilityVideos.navigation,
        },
      ],
    },
    caseStudies: {
      title: "See How Automation Solves Real Material Movement Challenges",
    },
    faq: {
      title: "FAQ",
      // DRAFT ANSWERS: the design lists the questions only.
      items: [
        {
          question: "What are AMRs used for in 3PL facilities?",
          answer:
            "AMRs automate repetitive material movement in 3PL facilities, including case picking, put away, cross-docking, and point-to-point transfers between receiving, storage, picking, staging, and dispatch areas.",
        },
        {
          question: "Can ANSCER AMRs support high-volume 3PL operations?",
          answer:
            "Yes. Fleets of ANSCER AMRs can run continuously across shifts, with fleet management assigning tasks and managing traffic to keep high order and shipment volumes moving.",
        },
        {
          question: "Can ANSCER AMRs operate without fixed infrastructure?",
          answer:
            "Yes. ANSCER AMRs map the facility and navigate it autonomously, so they don't need fixed tracks, floor tape, or major changes to the existing warehouse layout.",
        },
        {
          question: "Can ANSCER AMRs integrate with conveyors and warehouse systems?",
          answer:
            "Yes. Conveyor top modules handle automatic transfers at conveyor stations, and ANSCER workflows can be integrated with WMS, ERP, and other control systems so transport tasks are generated and tracked automatically.",
        },
        {
          question: "Are ANSCER AMRs suitable for pallet handling applications?",
          answer:
            "Yes. ANSCER pallet robots such as the PSR series pick up, transport, and drop off pallets between receiving, buffer, storage, staging, and dispatch areas.",
        },
        {
          question: "Which ANSCER AMRs are available for 3PL applications?",
          answer:
            "3PL operations commonly use the AR series with roller or belt conveyor top modules for cases and totes, and the PSR series for pallet movement and cross-docking. The right mix depends on your loads and workflows.",
        },
        {
          question: "How do I choose the right AMR for my 3PL operation?",
          answer:
            "The right robot depends on the load type, weight, route, and workflow. Talk to an ANSCER expert to match payloads, carriers, and travel routes to the right robot and top module.",
        },
        {
          question: "Can ANSCER AMRs scale as 3PL requirements increase?",
          answer:
            "Yes. You can start with a single workflow and add robots, routes, and workflows as clients and volumes grow, with fleet management coordinating the larger fleet.",
        },
      ],
    },
    cta: {
      title: "Your warehouse is unique. Your AMR solution should be too.",
      copy: "ANSCER solutions can be configured around your payloads, material types, warehouse layout, storage systems, travel routes, handover points, throughput requirements, and fulfillment workflows.",
      label: "Talk to an expert",
      href: "/contact-us",
    },
  },
  "electrical-electronics": {
    slug: "electrical-electronics",
    hero: {
      title: "Keep Electronics Manufacturing Moving with Precision.",
      copy: "Automate material movement, improve production efficiency, and keep components, assemblies, and finished goods moving across production and warehouse operations with ANSCER AMRs.",
      image: {
        src: `${electronicsPath}hero-banner.webp`,
        alt: "ANSCER AR 250 autonomous mobile robot carrying a carton past a PCB assembly line in an electronics factory",
      },
      primaryCta: { label: "Talk to an expert", href: "/contact-us" },
      secondaryCta: { label: "Explore", href: "#benefits" },
      stats: sharedStats,
    },
    benefits: {
      title: "What ANSCER brings to your electronics operation",
      intro:
        "ANSCER AMRs help electronics manufacturers improve production throughput, reduce manual handling, and maintain efficient material flow between assembly, testing, storage, and other operational areas.",
      image: {
        src: `${electronicsPath}overview.webp`,
        alt: "ANSCER ATR 1000 autonomous robot carrying a rack of circuit board trays on an electronics manufacturing floor",
      },
      items: [
        {
          title: "Improve production throughput and operational efficiency",
          copy: "Automate repetitive material movement to keep components, assemblies, and other materials flowing efficiently across production.",
        },
        {
          title: "Reduce manual handling and forklift traffic",
          copy: "Automate the movement of components, bins, trays, pallets, and other materials to reduce manual handling and forklift traffic across the facility.",
        },
        {
          title: "Minimize production downtime and transport delays",
          copy: "Automate repetitive transport tasks to help ensure materials reach the required production and operational areas without unnecessary delays.",
        },
        {
          title: "Improve material flow between assembly and testing areas",
          copy: "Move work-in-progress and other production materials efficiently between assembly stations, testing areas and storage locations.",
        },
        {
          title: "Enhance workplace safety in high-traffic environments",
          copy: "Reduce unnecessary manual transport and forklift movement across busy production floors and storage areas to support safer operations.",
        },
        {
          title: "Enable flexible automation without major floor modifications",
          copy: "Use SLAM-based autonomous navigation to introduce automated material movement without requiring fixed tracks or major floor modifications.",
        },
      ],
    },
    workflows: {
      title: "Autonomous workflows for electronics manufacturing",
      intro:
        "ANSCER AMRs support repetitive material-handling workflows across production lines, assembly stations, testing areas, warehouses, and storage operations, helping teams coordinate material movement throughout their facilities.",
      image: workflowMapImage,
      items: [
        "line-side-material-replenishment",
        "wip-transport",
        "finished-goods",
        "machine-tending",
        "pallet-handling",
      ],
    },
    capabilities: {
      title: "Automation that adapts to your production flow",
      intro:
        "ANSCER AMRs support flexible electronics manufacturing with precision navigation, docking, fleet coordination, autonomous charging, safety, and multi-application features.",
      items: [
        {
          title: "Flexible AMR Platform",
          copy: "A modular AMR platform supporting multiple material-handling applications, including conveyor integration, tugging, lifting, machine tending, and warehouse transport.",
          video: capabilityVideos.flexiblePlatform,
        },
        // DRAFT COPY below: the design only has copy for the first item.
        {
          title: "Intelligent Fleet Operations",
          copy: "Fleet management assigns tasks, manages traffic, and coordinates multiple AMRs so components and assemblies reach production and testing areas on schedule.",
          video: capabilityVideos.fleetOperations,
        },
        {
          title: "Continuous Autonomous Operation",
          copy: "Opportunity and automatic charging keep robots available across shifts, with fleet software scheduling charging around production demand.",
          video: capabilityVideos.continuousOperation,
        },
        {
          title: "Versatile Navigation Systems",
          copy: "Natural-feature and marker-based navigation let AMRs work in changing production layouts without fixed tracks, floor tape, or major infrastructure changes.",
          video: capabilityVideos.navigation,
        },
        {
          title: "Precision Material Movement",
          copy: "Accurate docking and positioning let AMRs pick up and drop off trays, bins, racks, and pallets at machines, conveyors, workstations, and storage locations.",
          video: capabilityVideos.precisionMovement,
        },
        {
          title: "Industrial-Ready & Safe",
          copy: "Built for busy production floors, with obstacle detection, safety-rated sensing, and speed control that let robots work alongside people and equipment.",
          video: capabilityVideos.industrialSafe,
        },
      ],
    },
    caseStudies: {
      title: "See How Automation Solves Real Material Movement Challenges",
    },
    faq: {
      title: "FAQ",
      items: [
        {
          question: "What are AMRs used for in electronics manufacturing?",
          answer:
            "AMRs can be used for line-side material replenishment, work-in-progress transport, finished goods movement, machine tending, pallet handling, warehouse transfer, and other repetitive material-handling applications.",
        },
        {
          question:
            "Can ANSCER AMRs support high-frequency electronics manufacturing operations?",
          answer:
            "Yes. ANSCER AMRs are designed for continuous, high-frequency material movement and scalable fleet deployment across manufacturing and warehouse environments.",
        },
        {
          question: "Can ANSCER AMRs operate without fixed infrastructure?",
          answer:
            "Yes. ANSCER AMRs use SLAM-based autonomous navigation and do not require fixed tracks, magnetic tapes, or major floor modifications.",
        },
        {
          question:
            "Can ANSCER AMRs integrate with production systems and any third party systems?",
          answer:
            "Yes. ANSCER AMRs can integrate with automatic doors, elevators, support conveyor interfacing, rack interaction, fleet management integration, and interoperability with industrial systems, depending on the application and system architecture.",
        },
        {
          question: "Are ANSCER AMRs suitable for machine tending?",
          answer:
            "Yes. The AR Series supports machine tending and production support applications, depending on the AMR model and application configuration.",
        },
        {
          question: "Are ANSCER AMRs suitable for pallet handling applications?",
          answer:
            "Yes. The PSR Series supports autonomous pallet transport, stacking, rack interfacing, and heavy-load handling operations.",
        },
        {
          question: "Which ANSCER AMRs are available for electronics applications?",
          answer: [
            "The AR Series supports flexible production and warehouse material movement, while the PSR Series is designed for autonomous pallet handling.",
            "The AR Series includes:",
            {
              list: [
                {
                  term: "AR250",
                  detail: "Light-load movement, component transport, and machine tending",
                },
                {
                  term: "AR650",
                  detail: "Production transfer, conveyor interfacing, and warehouse movement",
                },
                {
                  term: "AR1250",
                  detail: "Heavy-load transport, pallet movement, and finished goods transfer",
                },
              ],
            },
            "The PSR Series includes:",
            {
              list: [
                { term: "PSR 2000 G2G", detail: "Ground-to-ground pallet transport" },
                {
                  term: "PSR 1000R",
                  detail: "Rack interfacing, pallet stacking upto 3.6m, and conveyor interaction",
                },
                {
                  term: "PSR 2000",
                  detail: "Heavy-duty pallet stacking and transport for loads up to 2000 kg",
                },
              ],
            },
          ],
        },
        {
          question: "How do I choose the right AMR for my electronics operation?",
          answer:
            "The appropriate AMR depends on factors such as payload, material type, production layout, storage system, travel routes, handover points, machine or conveyor interfaces, and material-handling requirements.",
        },
      ],
    },
    cta: {
      title: "Your production flow is unique. Your AMR solution should be too.",
      copy: "ANSCER solutions can be configured around your payloads, material types, production layout, storage systems, travel routes, machine and conveyor interfaces, handover points, and material-handling requirements.",
      label: "Talk to an expert",
      href: "/contact-us",
    },
  },
  pharmaceuticals: {
    slug: "pharmaceuticals",
    hero: {
      title: "Keep Pharmaceutical Material Flow Moving.",
      copy: "Automate material movement, improve operational efficiency, and maintain consistent flow across raw material storage, finished goods storage, warehouse, and dispatch operations with ANSCER AMRs.",
      image: {
        src: `${pharmaPath}hero-banner.webp`,
        alt: "ANSCER GPR 1000 autonomous pallet robot beside a bottle-filling line in a pharmaceutical cleanroom",
      },
      primaryCta: { label: "Talk to an expert", href: "/contact-us" },
      secondaryCta: { label: "Explore", href: "#benefits" },
      stats: sharedStats,
    },
    benefits: {
      title: "What ANSCER brings to your pharmaceutical operation",
      intro:
        "ANSCER AMRs help pharmaceutical facilities improve operational efficiency, reduce manual material handling, and maintain accurate and consistent material movement across production and warehouse environments.",
      image: {
        src: `${pharmaPath}overview.webp`,
        alt: "ANSCER AR 250 autonomous mobile robot on the floor of a pharmaceutical manufacturing plant beside a bottling line",
      },
      items: [
        {
          title: "Improve warehouse efficiency",
          copy: "Automate repetitive material movement across warehouses, storage zones, and operational areas to improve overall efficiency.",
        },
        {
          title: "Reduce manual handling and forklift traffic",
          copy: "Automate the movement of pallets, cartons, bins, and other materials to reduce manual handling and forklift traffic across the facility.",
        },
        {
          title: "Minimize operational downtime and transport delays",
          copy: "Automate repetitive transport tasks to reduce delays in material movement and help maintain continuous production and warehouse operations.",
        },
        {
          title: "Improve traceability and material flow accuracy",
          copy: "Enable consistent and accurately positioned material movement across defined routes, storage locations, and transfer points.",
        },
        {
          title: "Enhance workplace safety in controlled environments",
          copy: "Reduce unnecessary manual transport and forklift movement in production and warehouse areas to support safer material-handling operations.",
        },
        {
          title: "Enable flexible automation without major floor modifications",
          copy: "Use SLAM-based autonomous navigation to introduce automated material movement without requiring fixed tracks or major floor modifications.",
        },
      ],
    },
    workflows: {
      title: "Autonomous workflows for pharmaceutical operations",
      intro:
        "ANSCER AMRs support repetitive material-handling workflows across production areas, warehouses, storage zones, and finished-goods operations, helping teams move materials between key stages of their daily operations.",
      image: workflowMapImage,
      items: ["finished-goods", "pallet-handling"],
    },
    capabilities: {
      title: "Automation That Adapts To Your Material Flow",
      intro:
        "From autonomous navigation and precision docking to charging, fleet coordination, and safety, ANSCER AMRs are designed to support reliable and flexible material-handling operations.",
      items: [
        {
          title: "Flexible AMR Platform",
          copy: "A modular AMR platform supporting multiple material-handling applications, including conveyor integration, lifting, warehouse transport, and production support workflows.",
          video: capabilityVideos.flexiblePlatform,
        },
        // DRAFT COPY below: the design only has copy for the first item.
        {
          title: "Intelligent Fleet Operations",
          copy: "Fleet management assigns tasks, manages traffic, and coordinates multiple AMRs so materials and finished goods move between production, storage, and dispatch on schedule.",
          video: capabilityVideos.fleetOperations,
        },
        {
          title: "Continuous Autonomous Operation",
          copy: "Opportunity and automatic charging keep robots available across shifts, with fleet software scheduling charging around production and dispatch demand.",
          video: capabilityVideos.continuousOperation,
        },
        {
          title: "Versatile Navigation Systems",
          copy: "SLAM-based navigation lets AMRs work without fixed tracks or floor modifications, while AGVs follow QR code markers on defined routes.",
          video: capabilityVideos.navigation,
        },
        {
          title: "Precision Material Movement",
          copy: "Accurate docking and positioning let AMRs pick up and drop off pallets, bins, and cartons at conveyors, storage locations, and transfer points.",
          video: capabilityVideos.precisionMovement,
        },
        {
          title: "Industrial-Ready & Safe",
          copy: "Obstacle detection, safety-rated sensing, and speed control let robots work alongside people in busy production and warehouse areas.",
          video: capabilityVideos.industrialSafe,
        },
      ],
    },
    caseStudies: {
      title: "See How Automation Solves Real Material Movement Challenges",
    },
    faq: {
      title: "FAQ",
      items: [
        {
          question: "What are AMRs used for in pharmaceutical facilities?",
          answer:
            "AMRs can be used for line-side material replenishment, finished goods movement, warehouse transfer, pallet handling, dispatch movement, and other material-handling applications.",
        },
        {
          question: "Can ANSCER AMRs support pharmaceutical operations?",
          answer:
            "Yes. ANSCER AMRs are designed for continuous and reliable material movement across production, warehouse, storage, and finished-goods operations.",
        },
        {
          question: "Can ANSCER AMRs operate without fixed infrastructure?",
          answer:
            "ANSCER AMRs use SLAM-based autonomous navigation and do not require fixed infrastructure or floor modifications, while ANSCER AGVs use QR code-based navigation, which requires QR code markers to be installed on the floor as part of the setup.",
        },
        {
          question: "Can ANSCER AMRs integrate with conveyors and warehouse systems?",
          answer:
            "Yes. ANSCER AMRs support conveyor interfacing, rack interaction, fleet management integration, and interoperability with industrial systems, depending on the application and system architecture.",
        },
        {
          question: "Are ANSCER AMRs suitable for pallet handling applications?",
          answer:
            "Yes. The PSR Series supports autonomous pallet transport, stacking, rack interfacing, and heavy-load handling applications.",
        },
        {
          question: "Which ANSCER AMRs are available for pharmaceutical applications?",
          answer: [
            "The AR Series supports flexible material movement and production support applications, while the PSR Series is designed for autonomous pallet handling.",
            "The AR Series includes:",
            {
              list: [
                {
                  term: "AR250",
                  detail: "Light-load movement, carton transport, and production replenishment",
                },
                {
                  term: "AR650",
                  detail: "Conveyor interfacing, warehouse movement, and finished-goods transfer",
                },
                {
                  term: "AR1250",
                  detail: "Heavy-load transport, pallet movement, and warehouse transfer",
                },
              ],
            },
            "The PSR Series includes:",
            {
              list: [
                {
                  term: "PSR G2G",
                  detail: "Ground-to-ground pallet transport for repetitive warehouse workflows",
                },
                {
                  term: "PSR 1000R",
                  detail: "Rack interfacing, pallet stacking, and conveyor interaction",
                },
                {
                  term: "PSR 2000",
                  detail: "Heavy-duty pallet stacking and transport for loads up to 2000 kg",
                },
              ],
            },
          ],
        },
        {
          question: "How do I choose the right AMR for my pharmaceutical operation?",
          answer:
            "The appropriate AMR depends on factors such as payload, material type, facility layout, storage system, travel routes, handover points, and material-handling requirements.",
        },
        {
          question: "Can ANSCER AMRs scale as operational requirements increase?",
          answer:
            "Yes. AMR fleets can be expanded as material movement requirements and operational demands grow.",
        },
      ],
    },
    cta: {
      title: "Your material flow is unique. Your AMR solution should be too.",
      copy: "ANSCER solutions can be configured around your payloads, material types, production layout, warehouse systems, storage requirements, travel routes, handover points, and material-flow requirements.",
      label: "Talk to an expert",
      href: "/contact-us",
    },
  },
  "white-goods": {
    slug: "white-goods",
    hero: {
      title: "Move More. Handle Heavy. Keep White Goods Flowing.",
      copy: "Automate the movement of bulky materials, components, pallets, and finished appliances across warehouses, production areas, and dispatch with ANSCER AMRs and AGVs.",
      image: {
        src: `${whiteGoodsPath}hero-banner.webp`,
        alt: "ANSCER AR 250 autonomous mobile robot on the floor of a white goods factory beside a line of washing machines",
      },
      primaryCta: { label: "Talk to an expert", href: "/contact-us" },
      secondaryCta: { label: "Explore", href: "#benefits" },
      stats: sharedStats,
    },
    benefits: {
      title: "What ANSCER brings to your white goods operation",
      intro:
        "ANSCER AMRs help white goods facilities improve warehouse throughput, reduce manual handling, and keep bulky materials and finished appliances moving efficiently across the operation.",
      image: {
        src: `${whiteGoodsPath}overview.webp`,
        alt: "ANSCER LBR 500 autonomous robot towing a cart of cartons past washing machines in a white goods manufacturing plant",
      },
      items: [
        {
          title: "Improve warehouse throughput and operational efficiency",
          copy: "Automate repetitive material movement to keep components, cartons, pallets, and finished appliances moving efficiently across warehouses.",
        },
        {
          title: "Reduce manual handling and forklift traffic",
          copy: "Automate the movement of pallets, cartons, and other materials to reduce manual handling and forklift traffic across busy warehouses.",
        },
        {
          title: "Accelerate warehouse transfer and dispatch operations",
          copy: "Move materials efficiently between storage, staging, fulfillment, and dispatch areas to help reduce transfer delays and keep orders moving.",
        },
        {
          title: "Minimize operational downtime and transport delays",
          copy: "Automate repetitive transport tasks to reduce delays in material movement and help maintain continuous warehouse and fulfillment operations.",
        },
        {
          title: "Improve workplace safety in high-traffic environments",
          copy: "Reduce unnecessary manual transport and forklift movement in busy warehouse and dispatch areas to support safer material-handling operations.",
        },
        {
          title: "Enable flexible automation without floor modifications",
          copy: "Use SLAM-based autonomous navigation to introduce automated material movement without requiring fixed tracks or major floor modifications.",
        },
      ],
    },
    workflows: {
      title: "Autonomous workflows for white goods operations",
      intro:
        "ANSCER AMRs support repetitive material-handling workflows across warehouses, storage areas, fulfillment zones, staging areas, and dispatch operations. They help teams move materials between key areas and maintain flow throughout the day.",
      image: workflowMapImage,
      // The design repeats "Point-to-Point Material Transfer" as a fourth tab; shown once here.
      items: ["cross-docking", "case-picking", "point-to-point"],
    },
    capabilities: {
      title: "Automation That Adapts To Your Warehouse And Material Flow",
      intro:
        "From autonomous navigation and precision docking to charging, fleet coordination, and safety, ANSCER AMRs are designed to support flexible and scalable warehouse and intralogistics operations.",
      items: [
        {
          title: "Flexible AMR Platform",
          copy: "A modular AMR platform supporting multiple material-handling applications, including warehouse transport, conveyor integration, tugging, lifting, and goods movement.",
          video: capabilityVideos.flexiblePlatform,
        },
        // DRAFT COPY below: the design only has copy for the first item.
        {
          title: "Intelligent Fleet Operations",
          copy: "Fleet management assigns tasks, manages traffic, and coordinates multiple AMRs so components, pallets, and finished appliances move between warehouse, staging, and dispatch on schedule.",
          video: capabilityVideos.fleetOperations,
        },
        {
          title: "Continuous Autonomous Operation",
          copy: "Opportunity and automatic charging keep robots available across shifts, with fleet software scheduling charging around peak warehouse and dispatch demand.",
          video: capabilityVideos.continuousOperation,
        },
        {
          title: "Versatile Navigation Systems",
          copy: "SLAM-based navigation lets AMRs work without fixed tracks or floor modifications, while AGVs follow QR code markers on defined routes.",
          video: capabilityVideos.navigation,
        },
        {
          title: "Precision Material Movement",
          copy: "Accurate docking and positioning let AMRs pick up and drop off pallets, cartons, and bulky loads at conveyors, racks, staging lanes, and dispatch points.",
          video: capabilityVideos.precisionMovement,
        },
        {
          title: "Industrial-Ready & Safe",
          copy: "Obstacle detection, safety-rated sensing, and speed control let robots carry heavy loads safely alongside people and forklifts in busy warehouses.",
          video: capabilityVideos.industrialSafe,
        },
      ],
    },
    caseStudies: {
      title: "See How Automation Solves Real Material Movement Challenges",
    },
    faq: {
      title: "FAQ",
      items: [
        {
          question: "What are AMRs used for in white goods facilities?",
          answer:
            "AMRs can be used for case picking, warehouse transfer, cross-docking, pallet movement, dispatch operations, and other repetitive material-handling applications.",
        },
        {
          question: "Can ANSCER AMRs support heavy-load white goods operations?",
          answer:
            "Yes. ANSCER AMRs support high-volume material movement and heavy-load warehouse workflows, with the appropriate model selected based on payload and application requirements.",
        },
        {
          question: "Can ANSCER AMRs operate without fixed infrastructure?",
          answer:
            "ANSCER AMRs use SLAM-based autonomous navigation and do not require fixed infrastructure or floor modifications, while ANSCER AGVs use QR code-based navigation, which requires QR code markers to be installed on the floor as part of the setup.",
        },
        {
          question: "Can ANSCER AMRs integrate with conveyors and warehouse systems?",
          answer:
            "Yes. ANSCER AMRs support conveyor interfacing, rack interaction, fleet management integration, and interoperability with industrial systems, depending on the application and system architecture.",
        },
        {
          question: "Are ANSCER AMRs suitable for pallet handling applications?",
          answer:
            "Yes. The PSR Series supports autonomous pallet transport, stacking, rack interfacing, and heavy-load handling applications.",
        },
        {
          question: "Which ANSCER AMRs are available for white goods applications?",
          answer: [
            "The AR Series supports flexible warehouse and intralogistics applications, while the PSR Series is designed for autonomous pallet handling.",
            "The AR Series includes:",
            {
              list: [
                {
                  term: "AR250",
                  detail: "Light-load movement, carton transport, and case picking",
                },
                {
                  term: "AR650",
                  detail: "Warehouse transfer, conveyor interfacing, and cross-zone movement",
                },
                {
                  term: "AR1250",
                  detail: "Heavy-load transport, pallet movement, and point-to-point transfer",
                },
                {
                  term: "ATR 1000",
                  detail: "Automated load orientation and station-to-station transfers",
                },
              ],
            },
            "The PSR Series includes:",
            {
              list: [
                { term: "PSR G2G", detail: "Ground-to-ground pallet transport" },
                {
                  term: "PSR 1000R",
                  detail: "Rack interfacing, pallet stacking, and conveyor interaction",
                },
                {
                  term: "PSR 2000R",
                  detail: "Rack interfacing, pallet stacking, and conveyor interaction",
                },
                {
                  term: "PSR 2000",
                  detail: "Heavy-duty pallet stacking and transport for loads up to 2000 kg",
                },
              ],
            },
            "The AGV series includes:",
            { list: [{ term: "AGV 100", detail: "Point-to-point transport" }] },
          ],
        },
        {
          question: "How do I choose the right AMR for my white goods operation?",
          answer:
            "The appropriate AMR depends on factors such as payload, material type, warehouse layout, storage system, travel routes, handover points, and material-handling requirements.",
        },
        {
          question: "Can ANSCER AMRs scale as warehouse requirements increase?",
          answer:
            "Yes. AMR fleets can be expanded as material movement requirements and warehouse operations grow.",
        },
      ],
    },
    cta: {
      title: "Your warehouse flow is unique. Your AMR solution should be too.",
      copy: "ANSCER solutions can be configured around your payloads, material types, warehouse layout, storage systems, travel routes, staging areas, handover points, and material-handling requirements.",
      label: "Talk to an expert",
      href: "/contact-us",
    },
  },
} satisfies Record<string, IndustryPageData>;

export type IndustrySlug = keyof typeof industries;
