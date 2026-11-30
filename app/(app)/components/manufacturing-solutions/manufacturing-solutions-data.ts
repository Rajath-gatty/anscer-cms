import { imagePath } from "../home/assets";
import {
  sharedStats,
  type WarehouseSolutionData,
  type WarehouseSolutionImage,
  type WarehouseSolutionPageData,
} from "../warehouse-solutions/warehouse-solutions-data";

/*
  Manufacturing solution pages share the warehouse solution layout section for
  section, so they reuse its data shape. Sections left out of an entry are not
  rendered, which lets a page ship before its full copy is ready.
*/
export type ManufacturingSolutionData = WarehouseSolutionData;
export type ManufacturingSolutionPageData = WarehouseSolutionPageData;

const basePath = `${imagePath}manufacturing-solutions/`;
const finishedGoodsPath = `${basePath}finished-goods/`;
const lineSidePath = `${basePath}line-side-replenishment/`;
const palletPath = `${basePath}pallet-and-heavy-load-handling/`;
const wipPath = `${basePath}work-in-progress/`;
const machineTendingPath = `${basePath}machine-tending/`;
const wastePath = `${basePath}waste-and-scrap-handling/`;

const footerBanner: WarehouseSolutionImage = {
  src: `${basePath}footer-banner.webp`,
  alt: "",
};

const primaryCta = { label: "Talk to an expert", href: "/contact-us" };
const secondaryCta = { label: "Explore", href: "#overview" };

/** Industry cards for the "Application" slider; each page picks its own images. */
const industry = {
  automotive: (path: string) => ({
    title: "Automotive",
    href: "/industries/automotive",
    image: {
      src: `${path}application/automotive.webp`,
      alt: "Robotic arms welding a car body on an automotive assembly line",
    },
  }),
  fmcg: (path: string) => ({
    title: "FMCG",
    href: "/industries/fmcg",
    image: {
      src: `${path}application/fmcg.webp`,
      alt: "FMCG warehouse with racks of packaged consumer goods and staged pallets",
    },
  }),
  foodAndBeverage: (path: string) => ({
    title: "Food & Beverages",
    href: "/industries/food-and-beverage",
    image: {
      src: `${path}application/food-and-beverages.webp`,
      alt: "Bottles of juice moving along a bottling line conveyor",
    },
  }),
  manufacturing: (path: string) => ({
    title: "Manufacturing",
    href: "/industries/manufacturing",
    image: {
      src: `${path}application/manufacturing.webp`,
      alt: "Technician assembling machined parts at a manufacturing workstation",
    },
  }),
  electronics: (path: string) => ({
    title: "Electronics",
    href: "/industries/electrical-electronics",
    image: {
      src: `${path}application/electronics.webp`,
      alt: "Circuit boards moving through an automated electronics production line",
    },
  }),
};

export const manufacturingSolutions = {
  "finished-goods": {
    slug: "finished-goods",
    hero: {
      title: "Move Finished Goods Without Slowing Production",
      copy: "Automate the movement of finished goods from production lines to staging, storage, quality, packaging and dispatch with autonomous pallet-handling robots, helping keep goods moving smoothly between each stage of your operation.",
      image: {
        src: `${finishedGoodsPath}hero-banner.webp`,
        alt: "ANSCER TR 500 robot towing a cart with a crate through a finished goods area",
      },
      primaryCta,
      secondaryCta,
      stats: sharedStats,
    },
    overview: {
      kicker: "Overview",
      title: "Keep Finished Goods Moving From Production To Dispatch",
      image: {
        src: `${finishedGoodsPath}overview.webp`,
        alt: "ANSCER AR 650 robot carrying a shrink-wrapped pallet of cases across a production floor",
      },
      paragraphs: [
        "Once products leave the production line, they still need to move through multiple stages before reaching the customer. Manual pallet transportation can cause unnecessary travel, forklift dependency and delays between these operations.",
        "ANSCER automates this internal movement with autonomous pallet-handling robots that connect production and logistics workflows.",
      ],
      callout: [
        { text: "Production completes. " },
        { text: "Robots move", emphasis: true },
        { text: ". Systems coordinate." },
      ],
      closing:
        "This allows manufacturing teams to focus on production while autonomous robots handle repetitive finished-goods transportation.",
    },
    problem: {
      kicker: "Problem",
      title: "When Finished Goods Movement Slows Production",
      intro:
        "As production volumes increase, moving completed products efficiently becomes just as important as producing them. Manual transportation can create delays, congestion and unnecessary dependency on operators and forklifts.",
      // TODO(copy): body text for items 2–4 is collapsed in the design — confirm with content team.
      items: [
        {
          title: "Production-to-Warehouse Delays",
          copy: "Finished goods can accumulate near production lines when transport is not available at the right time.",
          image: {
            src: `${finishedGoodsPath}problem/problem-1.webp`,
            alt: "Pallets of finished goods piling up beside a production line",
          },
        },
        {
          title: "Forklift Dependency",
          copy: "Every pallet move waits on an available forklift and driver, tying throughput to forklift capacity.",
          image: {
            src: `${finishedGoodsPath}problem/problem-2.webp`,
            alt: "Forklift carrying a pallet of cases through a warehouse aisle",
          },
        },
        {
          title: "Congested Work Zones",
          copy: "Pallets waiting for transport crowd staging and dock areas, slowing movement for people and vehicles.",
          image: {
            src: `${finishedGoodsPath}problem/problem-3.webp`,
            alt: "Pallets of goods crowding the floor near loading dock doors",
          },
        },
        {
          title: "Limited Movement Visibility",
          copy: "Without connected tracking, teams struggle to see where finished goods are and when they will reach dispatch.",
          image: {
            src: `${finishedGoodsPath}problem/problem-4.webp`,
            alt: "Supervisor with a clipboard looking down a warehouse aisle of stacked pallets",
          },
        },
      ],
    },
    solution: {
      kicker: "Solution",
      title: "From Finished Goods Accumulation To Continuous Autonomous Flow",
      intro:
        "Finished goods movement often depends on manual coordination between production, warehouse and logistics teams to align schedules, manage handoffs and keep shipments on track.",
      workflowTitle: "Traditional Workflow",
      steps: [
        {
          title: "Production",
          copy: "Finished goods are packaged, labeled, and inspected at the end of production before moving to the collection stage.",
          image: {
            src: `${finishedGoodsPath}solution/solution-1.webp`,
            alt: "Operator checking packaged boxes on an end-of-line conveyor",
          },
        },
        {
          title: "Manual pickup",
          copy: "Operators manually collect packaged goods from the production line and place them on pallets for transport to the staging area.",
          image: {
            src: `${finishedGoodsPath}solution/solution-2.webp`,
            alt: "Operator stacking boxes from a conveyor onto a pallet",
          },
        },
        {
          title: "Forklift transport & staging",
          copy: "Forklifts move pallets to the staging area, where they remain until the outbound truck arrives or the dispatch window opens.",
          image: {
            src: `${finishedGoodsPath}solution/solution-3.webp`,
            alt: "Forklift moving a pallet of boxes into a staging area",
          },
        },
        {
          title: "Warehouse / Dispatch",
          copy: "Staged pallets are loaded onto outbound vehicles. Final checks are completed before the vehicles leave the facility for delivery.",
          image: {
            src: `${finishedGoodsPath}solution/solution-4.webp`,
            alt: "Forklift loading a pallet into a truck at the dispatch dock while an operator checks the load",
          },
        },
      ],
      closing:
        "ANSCER's robots can move finished goods between production lines, quality areas, packaging stations, warehouses, staging zones and dispatch docks while fleet software coordinates tasks and provides operational visibility.",
    },
    process: {
      kicker: "Finished Goods Workflow",
      title: "A Connected Workflow From Production To Dispatch",
      intro:
        "Finished goods automation becomes more effective when robotic movement is connected to the systems already managing production and logistics operations.",
      image: {
        src: `${imagePath}warehouse/section-5.png`,
        alt: "Top-down facility layout showing an autonomous robot routing between storage racks and dispatch areas",
      },
      steps: [
        {
          title: "Task Generation",
          copy: "A finished-goods transport request is generated through the connected production, warehouse or logistics system.",
        },
        {
          title: "Robot Assignment",
          copy: "The fleet management system assigns the transport task to an available robot.",
        },
        {
          title: "Pallet Pickup",
          copy: "The robot autonomously navigates to the pickup point and uses its pallet lifter to lift the finished-goods pallet.",
        },
        {
          title: "Autonomous Movement",
          copy: "The robot transports the load through the facility while navigating around people, equipment and changing operating conditions.",
        },
        {
          title: "Destination Delivery",
          copy: "The finished goods are delivered to the assigned warehouse, staging, quality, packaging or dispatch location.",
        },
        {
          title: "Task Completion & Continuous Operation",
          copy: "The movement status is updated through the connected fleet and enterprise systems, the robot then becomes part of a repeatable transport cycle.",
        },
      ],
      cta: {
        text: "Let's identify where automated finished goods movement can increase throughput, accuracy, and operational resilience.",
        label: "Talk to an expert",
        href: "/contact-us",
      },
    },
    portfolio: {
      kicker: "Product Portfolio",
      title: "One Robot For Finished Goods. Multiple Material-Flow Possibilities.",
      intro:
        "Finished goods movement often involves palletized loads moving between production, warehouse and dispatch areas. The AR Series can be configured with a pallet lifter to support these workflows.",
      items: [
        {
          name: "AR Series + Pallet Lifter",
          copy: "Designed for efficient and reliable pallet handling of various pallet types in constrained environments.",
          href: "/products/ar",
          image: {
            src: `${finishedGoodsPath}product-portfolio/product-1.webp`,
            alt: "ANSCER AR 250 robot with a pallet lifter module",
          },
        },
        {
          name: "AR Series + Auto Tugger",
          copy: "Designed for automated trolley handling across production and warehouse environments.",
          href: "/products/ar",
          image: {
            src: `${finishedGoodsPath}product-portfolio/product-2.webp`,
            alt: "ANSCER TR 500 robot with an automatic tugger hitch",
          },
        },
        {
          name: "AR Series + Manual Tugger",
          copy: "Designed for operator-assisted multi-trolley transport across production and warehouse environments.",
          href: "/products/ar",
          image: {
            src: `${finishedGoodsPath}product-portfolio/product-3.webp`,
            alt: "ANSCER TR 500 robot with a manual tugger attachment",
          },
        },
        {
          name: "PSR 2000",
          copy: "A heavy-duty pallet stacking AMR built for automated pickup, lifting and placement of open pallets.",
          href: "/products/psr/psr2000",
          image: {
            src: `${finishedGoodsPath}product-portfolio/product-4.webp`,
            alt: "ANSCER PSR 2000 autonomous pallet stacker",
          },
        },
      ],
    },
    applications: {
      kicker: "Application",
      title: "One Autonomous Platform. Multiple Manufacturing Flows.",
      items: [
        industry.automotive(finishedGoodsPath),
        industry.fmcg(finishedGoodsPath),
        industry.foodAndBeverage(finishedGoodsPath),
        industry.manufacturing(finishedGoodsPath),
      ],
    },
    impact: {
      kicker: "Operational Impact",
      title: "What Changes When Finished Goods Movement Becomes Autonomous?",
      items: [
        {
          title: "Faster product movement",
          copy: "Move completed products continuously between production, storage, staging and dispatch without waiting for manual transport.",
        },
        {
          title: "Reduce manual forklift dependency",
          copy: "Automate repetitive pallet transportation and reduce the need for frequent forklift movement across operational zones.",
        },
        {
          title: "Improve production flow",
          copy: "Keep finished goods moving away from production lines so downstream operations remain connected.",
        },
        {
          title: "Improve workplace safety",
          copy: "Reduce repetitive manual handling and unnecessary vehicle movement across production and warehouse environments.",
        },
        {
          title: "Consistent material flow",
          copy: "Create predictable transport cycles between production, warehouse and logistics operations.",
        },
        {
          title: "Real-time visibility",
          copy: "Track robot missions, task status and finished-goods movement through connected fleet and enterprise systems.",
        },
        {
          title: "Better workforce utilization",
          copy: "Allow operators to focus on production, quality and other higher-value activities instead of repetitive transportation.",
        },
        {
          title: "Scale with demand",
          copy: "Add autonomous transport capacity as production volumes, facilities or material-flow requirements increase.",
        },
      ],
    },
    caseStudies: {
      title: "Finished Goods Movement In Action",
      // TODO(links): enable once the case studies listing page exists.
      // viewAll: { label: "View all case studies", href: "/case-studies" },
    },
    faq: {
      title: "FAQ",
      items: [
        {
          question: "What is finished goods movement?",
          answer:
            "Finished goods movement is the transportation of completed products from production lines to areas such as quality inspection, packaging, staging, storage or dispatch.",
        },
        {
          question: "How can AMRs automate finished goods movement?",
          answer:
            "AMRs can autonomously pick up, transport and deliver palletized finished goods between predefined operational locations.",
        },
        {
          question: "Which ANSCER robot is used for finished goods movement?",
          answer:
            "The AR Series with a Pallet Lifter Top Module is designed to support autonomous pallet movement across manufacturing and warehouse environments.",
        },
        {
          question: "Can the AR Series integrate with WMS, MES and ERP systems?",
          answer:
            "Yes. The solution can connect with enterprise and warehouse systems to support task generation, coordination and movement visibility.",
        },
        {
          question: "Can finished goods be moved directly from production to dispatch?",
          answer:
            "Yes. Transport workflows can be configured around the facility's operational requirements, including movement from production to staging, storage, packaging, quality or dispatch.",
        },
        {
          question: "Can the solution work alongside people and forklifts?",
          answer:
            "The autonomous workflow can be designed to operate within dynamic manufacturing and warehouse environments, using navigation and safety systems to manage movement around changing conditions.",
        },
        {
          question: "Can the system scale as production increases?",
          answer:
            "Yes. Autonomous transport capacity can be expanded as material-flow requirements and operational needs grow.",
        },
      ],
    },
    cta: {
      title: "Keep Finished Goods Moving.",
      copy: "Tell us about your production lines, pallet movement and downstream logistics. Our automation team can help identify the right autonomous transport workflow for your facility.",
      label: "Book a demo",
      href: "/contact-us",
      image: footerBanner,
    },
  },
  "line-side-replenishment": {
    slug: "line-side-replenishment",
    hero: {
      title: "Autonomous Line-Side Replenishment For Uninterrupted Production",
      copy: "Automate the movement of materials, components, bins, totes, pallets and carts from storage and kitting areas directly to production lines with autonomous mobile robots.",
      image: {
        src: `${lineSidePath}hero-banner.webp`,
        alt: "ANSCER LBR 500 robot towing a cart of boxes through a production facility",
      },
      primaryCta,
      secondaryCta,
      stats: sharedStats,
    },
    overview: {
      kicker: "Overview",
      title: "Keep Production Supplied With Autonomous Material Flow",
      image: {
        src: `${lineSidePath}overview.webp`,
        alt: "ANSCER TR 500 robot towing a cart with a crate across a shop floor",
      },
      paragraphs: [
        "Production lines depend on a continuous supply of materials and components at the right place and the right time. ANSCER's autonomous line-side replenishment links storage, supermarkets, kitting, and production via automated material movement.",
      ],
      callout: [
        { text: "Production runs. " },
        { text: "Robots replenish", emphasis: true },
        { text: ". Software coordinates." },
      ],
      closing:
        "AMRs handle repetitive transport while production teams remain focused on assembly and value-added operations.",
    },
    problem: {
      kicker: "Problem",
      title: "When Material Shortages Slow Production",
      intro:
        "Line-side replenishment becomes increasingly complex as production volumes, material variety and delivery frequency increase. Manual transport, forklift movement and disconnected replenishment processes can create delays, excess inventory and unnecessary movement around production areas.",
      // TODO(copy): body text for items 2–4 is collapsed in the design — confirm with content team.
      items: [
        {
          title: "Material Shortages",
          copy: "Delayed replenishment can leave production stations waiting for required components.",
          image: {
            src: `${lineSidePath}problem/problem-1.webp`,
            alt: "Workstation with empty component bins waiting to be restocked",
          },
        },
        {
          title: "Repetitive Transport",
          copy: "Operators and forklifts make the same trips between storage and the line throughout every shift.",
          image: {
            src: `${lineSidePath}problem/problem-2.webp`,
            alt: "Forklift carrying materials from storage racks toward the production area",
          },
        },
        {
          title: "Excess Line-Side Inventory",
          copy: "Infrequent deliveries push teams to stockpile materials at workstations, taking up valuable floor space.",
          image: {
            src: `${lineSidePath}problem/problem-3.webp`,
            alt: "Pallets of boxes and stacked bins crowding the space beside a production line",
          },
        },
        {
          title: "Production-Area Congestion",
          copy: "Forklifts, carts and people sharing the same aisles slow movement and increase safety risks.",
          image: {
            src: `${lineSidePath}problem/problem-4.webp`,
            alt: "Busy production aisle with forklifts and workers moving materials",
          },
        },
      ],
    },
    solution: {
      kicker: "Solution",
      title: "From Manual Replenishment To Continuous Material Flow",
      intro:
        "Traditional line-side replenishment relies on operators to respond to material requests, deliver supplies to the production line and return empty containers.",
      workflowTitle: "Traditional Workflow",
      steps: [
        {
          title: "Material request",
          copy: "Line operators request replenishment when supplies run low. The material handling team checks the request and prepares the required parts in storage.",
          image: {
            src: `${lineSidePath}solution/solution-1.webp`,
            alt: "Operator checking a tablet beside storage bins of components",
          },
        },
        {
          title: "Manual transport",
          copy: "An operator collects the materials and moves them from storage to the production line using a trolley or forklift, coordinating the trip with other tasks.",
          image: {
            src: `${lineSidePath}solution/solution-2.webp`,
            alt: "Operator pushing a trolley of bins through a storage aisle",
          },
        },
        {
          title: "Line-side delivery",
          copy: "Materials are delivered to the designated line-side location. The operator unloads the containers and positions supplies within reach of the production team.",
          image: {
            src: `${lineSidePath}solution/solution-3.webp`,
            alt: "Operator unloading bins from a trolley at a production workstation",
          },
        },
        {
          title: "Empty container return",
          copy: "After materials are consumed, operators collect the empty containers and return them to storage for reuse, completing the replenishment cycle.",
          image: {
            src: `${lineSidePath}solution/solution-4.webp`,
            alt: "Operator returning empty bins to a storage rack",
          },
        },
      ],
      closing:
        "ANSCER's autonomous mobile robots automate repetitive material movement between storage areas, supermarkets, kitting zones and production lines.",
    },
    process: {
      kicker: "Line-Side Replenishment Workflow",
      title: "A Connected Workflow From Material Request To Line-Side Delivery",
      intro:
        "Line-side replenishment automation connects production requirements with autonomous material movement, creating a repeatable supply cycle between storage and manufacturing operations.",
      image: {
        src: `${imagePath}warehouse/section-5.png`,
        alt: "Top-down facility layout showing an autonomous robot routing between storage racks and production areas",
      },
      steps: [
        {
          title: "Task Generation",
          copy: "Replenishment tasks are generated through connected MES, WMS, ERP or production systems according to material requirements.",
        },
        {
          title: "Material Preparation",
          copy: "Required materials, components, bins, totes, carts, shelves or pallets are prepared for transport.",
        },
        {
          title: "Material Handover",
          copy: "The load is transferred to the robot through the defined loading or pickup process.",
        },
        {
          title: "Autonomous Movement",
          copy: "The robot navigates between storage, supermarkets, kitting areas and production lines while responding to obstacles and changing conditions.",
        },
        {
          title: "Line-Side Delivery",
          copy: "Materials are delivered to the designated production station or replenishment point.",
        },
        {
          title: "Return & Replenishment",
          copy: "Empty containers or transport units are collected and returned while the next replenishment task is assigned.",
        },
      ],
      cta: {
        text: "Let's identify where automated line-side replenishment can increase throughput, accuracy, and operational resilience.",
        label: "Talk to an expert",
        href: "/contact-us",
      },
    },
    portfolio: {
      kicker: "Product Portfolio",
      title: "Choose The Right Robot For Your Replenishment Flow",
      intro:
        "Different production environments require different payload capacities and material-handling configurations. ANSCER's robotic platforms can be configured to support diverse line-side replenishment requirements.",
      items: [
        {
          name: "AR Series + Auto Tugger",
          copy: "Designed for automated trolley handling across production and warehouse environments.",
          href: "/products/ar",
          image: {
            src: `${lineSidePath}product-portfolio/product-1.webp`,
            alt: "ANSCER TR 500 robot with an automatic tugger hitch",
          },
        },
        {
          name: "AR Series + Manual Tugger",
          copy: "Designed for operator-assisted multi-trolley transport across production and warehouse environments.",
          href: "/products/ar",
          image: {
            src: `${lineSidePath}product-portfolio/product-2.webp`,
            alt: "ANSCER TR 500 robot with a manual tugger attachment",
          },
        },
        {
          name: "AR Series + Shelf Lifter",
          copy: "Designed for lifting and transporting a variety of payloads in dense layouts with dynamic material flows.",
          href: "/products/ar",
          image: {
            src: `${lineSidePath}product-portfolio/product-3.webp`,
            alt: "ANSCER AR 250 robot with a shelf lifter module",
          },
        },
        {
          name: "LBR 500",
          copy: "A compact, free-lift AMR designed for handling diverse trolleys in low-clearance environments.",
          href: "/products/psr/lbr500",
          image: {
            src: `${lineSidePath}product-portfolio/product-4.webp`,
            alt: "ANSCER LBR 500 autonomous mobile robot",
          },
        },
      ],
    },
    applications: {
      kicker: "Application",
      title: "One Solution. Multiple Production Workflows.",
      items: [
        industry.automotive(lineSidePath),
        industry.electronics(lineSidePath),
        industry.manufacturing(lineSidePath),
        industry.fmcg(lineSidePath),
      ],
    },
    impact: {
      kicker: "Operational Impact",
      title: "What Changes When Line-Side Replenishment Becomes Autonomous?",
      items: [
        {
          title: "Maintain material availability",
          copy: "Automated replenishment helps deliver required materials to production lines on time.",
        },
        {
          title: "Reduce production interruptions",
          copy: "Continuous material movement helps reduce shortages caused by delayed replenishment.",
        },
        {
          title: "Reduce manual transport",
          copy: "AMRs handle repetitive movement between storage, kitting and production areas.",
        },
        {
          title: "Support lean inventory",
          copy: "More frequent automated deliveries can reduce the need to hold excessive material at workstations.",
        },
        {
          title: "Improve workplace safety",
          copy: "Reducing forklift and manual transport activity around production areas can help create safer working environments.",
        },
        {
          title: "Increase material visibility",
          copy: "Connected systems provide visibility into replenishment tasks, material movement and delivery status.",
        },
        {
          title: "Scale with production demand",
          copy: "Robotic capacity can be expanded as production requirements and material-flow volumes increase.",
        },
      ],
    },
    caseStudies: {
      title: "See Autonomous Replenishment In Action",
      // TODO(links): enable once the case studies listing page exists.
      // viewAll: { label: "View all case studies", href: "/case-studies" },
    },
    faq: {
      title: "FAQ",
      items: [
        {
          question: "What is line-side replenishment?",
          answer:
            "Line-side replenishment is the automated or manual delivery of materials, components, bins, totes, pallets or other production supplies from storage or staging areas to production lines.",
        },
        {
          question: "How do AMRs support line-side replenishment?",
          answer:
            "AMRs autonomously transport materials between warehouses, supermarkets, kitting areas and production stations based on assigned replenishment tasks.",
        },
        {
          question: "Can AMRs replace forklifts for line-side replenishment?",
          answer:
            "AMRs can automate suitable repetitive transport workflows and reduce dependency on forklifts, depending on payload, facility layout and material-handling requirements.",
        },
        {
          question: "Can empty containers be returned automatically?",
          answer:
            "Yes. Replenishment workflows can include the automated collection and return of empty bins, totes, carts, shelves or other transport units.",
        },
        {
          question: "Can the robots integrate with WMS, MES or ERP systems?",
          answer:
            "ANSCER's automation workflows can be connected with relevant operational systems to coordinate tasks and provide visibility into material movement.",
        },
      ],
    },
    cta: {
      title: "Keep Your Production Lines Supplied, Automatically",
      copy: "Tell us about your production layout, material flow and replenishment requirements. Our automation team can help identify the right robotic approach for connecting storage and production.",
      label: "Book a demo",
      href: "/contact-us",
      image: footerBanner,
    },
  },
  "pallet-and-heavy-load-handling": {
    slug: "pallet-and-heavy-load-handling",
    hero: {
      title: "Autonomous Pallet Handling For Continuous Material Flow",
      copy: "Automate the movement of pallets and heavy loads across storage, production, staging and dispatch with autonomous robots built for demanding industrial environments.",
      image: {
        src: `${palletPath}hero-banner.webp`,
        alt: "ANSCER AR 650 robot carrying a pallet of cases between warehouse racks",
      },
      primaryCta,
      secondaryCta,
      stats: sharedStats,
    },
    overview: {
      kicker: "Overview",
      title: "Turn Heavy-Load Movement Into An Autonomous Workflow",
      image: {
        src: `${palletPath}overview.webp`,
        alt: "ANSCER PSR 2000 robot carrying a heavy pallet of boxes near a loading dock",
      },
      paragraphs: [
        "Pallets, raw materials, components and finished goods constantly move between storage, production, staging and dispatch. Traditionally, these movements depend on forklifts, pallet trucks and operators.",
        "ANSCER transforms these repetitive transport activities into an autonomous material-flow process:",
      ],
      callout: [
        { text: "People coordinate. " },
        { text: "Robots move", emphasis: true },
        { text: ". Software handles." },
      ],
      closing:
        "Autonomous pallet handling helps connect warehouses and production areas while reducing dependency on repetitive manual transport and keeping materials moving where they are needed.",
    },
    problem: {
      kicker: "Problem",
      title: "When Heavy Loads Slow Down Production",
      intro:
        "Pallet and heavy-load movement becomes increasingly challenging as production volumes, facility size and material requirements grow. Forklift traffic, manual transport and repeated material movement can create congestion, safety concerns and interruptions across the production flow.",
      // TODO(copy): body text for items 2–4 is collapsed in the design — waiting on the content team.
      items: [
        {
          title: "Forklift Dependency",
          copy: "Frequent pallet movement relies on forklifts, operators and continuous vehicle availability.",
          image: {
            src: `${palletPath}problem/problem-1.webp`,
            alt: "Forklift carrying a pallet of boxes across a warehouse floor",
          },
        },
        {
          title: "Production Delays",
          copy: "",
          image: {
            src: `${palletPath}problem/problem-2.webp`,
            alt: "Operator standing at a production workstation waiting for materials",
          },
        },
        {
          title: "Safety & Congestion",
          copy: "",
          image: {
            src: `${palletPath}problem/problem-3.webp`,
            alt: "Busy warehouse aisle with a forklift, pallets and workers sharing the space",
          },
        },
        {
          title: "High Manual Effort",
          copy: "",
          image: {
            src: `${palletPath}problem/problem-4.webp`,
            alt: "Workers manually stacking boxes onto pallets",
          },
        },
      ],
    },
    solution: {
      kicker: "Solution",
      title: "From Forklift-Dependent Movement To Autonomous Pallet Flow",
      intro:
        "Pallet handling relies on operators and vehicles to move heavy loads between storage, production, and staging, keeping materials flowing throughout the facility.",
      workflowTitle: "Traditional Workflow",
      steps: [
        {
          title: "Pick up",
          copy: "Pallets and heavy loads are collected from the source area, often using manual equipment like pallet jacks or forklifts. Operators prepare the load for transport to the next destination.",
          image: {
            src: `${palletPath}solution/solution-1.webp`,
            alt: "Operator collecting a pallet of boxes with a pallet jack",
          },
        },
        {
          title: "Manual transport",
          copy: "Heavy loads are moved across the facility using forklifts or pallet jacks. Transport speed depends on operator availability, aisle congestion, and the weight of the load.",
          image: {
            src: `${palletPath}solution/solution-2.webp`,
            alt: "Operator pulling a loaded pallet jack past storage racks",
          },
        },
        {
          title: "Production/Storage",
          copy: "Pallets and heavy loads are placed into production workstations for processing, assembly, or finishing. Excess material is staged in storage racks or buffer zones.",
          image: {
            src: `${palletPath}solution/solution-3.webp`,
            alt: "Operator positioning a pallet of boxes beside a production workstation",
          },
        },
        {
          title: "Stage & Dispatch",
          copy: "Completed pallets and heavy loads are staged in a dispatch area, where they are verified against outbound orders. Then they are loaded onto trucks or trailers for delivery.",
          image: {
            src: `${palletPath}solution/solution-4.webp`,
            alt: "Operator checking a staged pallet at the dispatch dock",
          },
        },
      ],
      closing:
        "ANSCER's autonomous pallet-handling solution uses the AR Series with a pallet lifter configuration to automate heavy-load transportation across manufacturing and warehouse environments.",
    },
    process: {
      kicker: "Pallet & Heavy Load Handling Workflow",
      title: "A Connected Workflow From Task Generation To Heavy-Load Delivery",
      intro:
        "Pallet handling automation becomes more effective when robotic transport is connected directly to the facility's existing production and warehouse systems.",
      image: {
        src: `${imagePath}warehouse/section-5.png`,
        alt: "Top-down facility layout showing an autonomous robot routing between storage racks and delivery points",
      },
      steps: [
        {
          title: "Task Generation",
          copy: "Transport tasks are generated through MES, WMS, ERP or operator requests based on material requirements.",
        },
        {
          title: "Pallet Pickup",
          copy: "The robot receives its mission and autonomously travels to the designated pallet pickup location.",
        },
        {
          title: "Load Handling",
          copy: "The pallet lifter engages with and lifts the designated pallet or heavy load for transport.",
        },
        {
          title: "Autonomous Movement",
          copy: "The robot navigates through the facility while responding to obstacles, traffic and changing operating conditions.",
        },
        {
          title: "Destination Delivery",
          copy: "The load is accurately delivered to its designated production line, storage area, staging zone or dispatch point.",
        },
        {
          title: "Continuous Operation",
          copy: "After completing the mission, the robot becomes part of a continuous transport cycle, moving the next required load or returning empty pallets as needed.",
        },
      ],
      cta: {
        text: "Let's identify where automated pallet & heavy load handling can increase throughput, accuracy, and operational resilience.",
        label: "Talk to an expert",
        href: "/contact-us",
      },
    },
    portfolio: {
      kicker: "Product Portfolio",
      title: "Choose The Right Robot For Your Heavy-Load Workflow",
      intro:
        "Different material-handling operations require different payload capacities, configurations and load-handling approaches. ANSCER's robotic platforms can be configured to support demanding pallet and heavy-load applications.",
      items: [
        {
          name: "AR Series + Pallet Lifter",
          copy: "Designed for efficient and reliable pallet handling of various pallet types in constrained environments.",
          href: "/products/ar",
          image: {
            src: `${palletPath}product-portfolio/product-1.webp`,
            alt: "ANSCER AR 250 robot with a pallet lifter module",
          },
        },
        {
          name: "PSR G2G",
          copy: "A heavy-duty pallet handling AMR for automated ground-to-ground transport of open pallets.",
          href: "/products/psr/psrg2g",
          image: {
            src: `${palletPath}product-portfolio/product-2.webp`,
            alt: "ANSCER PSR G2G autonomous pallet robot",
          },
        },
        {
          name: "PSR 1000R",
          copy: "A pallet stacking AMR with extended fork reach for efficient pallet handling of open and closed pallets.",
          href: "/products/psr/psr1000r",
          image: {
            src: `${palletPath}product-portfolio/product-3.webp`,
            alt: "ANSCER PSR 1000R autonomous pallet stacker",
          },
        },
        {
          name: "PSR 2000",
          copy: "A heavy-duty pallet stacking AMR built for automated pickup, lifting and placement of open pallets.",
          href: "/products/psr/psr2000",
          image: {
            src: `${palletPath}product-portfolio/product-4.webp`,
            alt: "ANSCER PSR 2000 autonomous pallet stacker",
          },
        },
        {
          name: "PLR 1000 e",
          copy: "Designed for efficient ground-to-ground pallet movement through electric-actuated lifting.",
          // TODO(links): PLR 1000 e has no product page yet — point it there once it exists.
          href: "/products",
          image: {
            src: `${palletPath}product-portfolio/product-5.webp`,
            alt: "ANSCER PLR 1000 e electric pallet lifting robot",
          },
        },
        {
          name: "GPR 1000",
          copy: "Designed for handling open and closed pallets in space constrained, high-throughput warehouses.",
          href: "/products/psr/gpr1000",
          image: {
            src: `${palletPath}product-portfolio/product-6.webp`,
            alt: "ANSCER GPR 1000 autonomous pallet robot",
          },
        },
      ],
    },
    applications: {
      kicker: "Application",
      title: "One Technology. Multiple Heavy-Load Workflows.",
      items: [industry.manufacturing(palletPath)],
    },
    impact: {
      kicker: "Operational Impact",
      title: "What Changes When Pallet Movement Becomes Autonomous?",
      items: [
        {
          title: "Reduce forklift dependency",
          copy: "Robots handle repetitive pallet transportation, reducing reliance on forklifts and manual material movement.",
        },
        {
          title: "Improve material availability",
          copy: "Automated transport helps deliver raw materials, components and finished goods where they are needed on time.",
        },
        {
          title: "Maintain production flow",
          copy: "Continuous autonomous movement helps reduce delays between storage, production, staging and dispatch.",
        },
        {
          title: "Improve workplace safety",
          copy: "Reducing forklift traffic and repetitive manual heavy-load handling can help create safer operating environments.",
        },
        {
          title: "Optimize internal logistics",
          copy: "Connected robotic transport improves coordination between warehouses, production lines, staging areas and dispatch.",
        },
        {
          title: "Increase operational visibility",
          copy: "Fleet-management systems provide visibility into robot missions, task status, utilization and material movement.",
        },
        {
          title: "Use labor more effectively",
          copy: "Operators can spend less time on repetitive pallet transportation and more time on activities requiring human involvement.",
        },
        {
          title: "Scale with production",
          copy: "Additional robots can be deployed as material-movement requirements and production volumes increase.",
        },
      ],
    },
    caseStudies: {
      title: "See Autonomous Heavy-Load Handling In Action",
      // TODO(links): enable once the case studies listing page exists.
      // viewAll: { label: "View all case studies", href: "/case-studies" },
    },
    faq: {
      title: "FAQ",
      items: [
        {
          question: "What types of loads can ANSCER robots handle?",
          answer:
            "ANSCER's autonomous platforms can be configured for palletized materials, raw materials, components, finished goods and other heavy unit loads based on the application and payload requirements.",
        },
        {
          question: "Can the robots work alongside forklifts and operators?",
          answer:
            "Yes. The autonomous workflow can operate within dynamic industrial environments alongside people and other equipment, with appropriate safety and facility configurations.",
        },
        {
          question: "Can pallet handling be integrated with existing systems?",
          answer:
            "The solution can connect with systems such as MES, WMS and ERP to support task generation, transport coordination and operational visibility.",
        },
        {
          question: "Can the robots handle different pallet movement routes?",
          answer:
            "Yes. Autonomous navigation allows robots to support dynamic routes between defined pickup and delivery locations based on the facility workflow.",
        },
        {
          question: "Can the system scale as production increases?",
          answer:
            "The robotic fleet can be expanded to support increasing material-movement requirements and evolving production workflows.",
        },
        {
          question: "What types of pallets can ANSCER AMRs handle?",
          answer: "ANSCER AMRs can handle both open and closed pallets.",
        },
      ],
    },
    cta: {
      title: "Let's Automate Your Heavy-Load Material Flow",
      copy: "Tell us about your facility, payload requirements and material movement challenges. Our automation team can help identify the right robotic approach for your pallet and heavy-load handling requirements.",
      label: "Book a demo",
      href: "/contact-us",
      image: footerBanner,
    },
  },
  "work-in-progress": {
    slug: "work-in-progress",
    hero: {
      title: "Autonomous WIP Transport For Continuous Production Flow",
      copy: "Automate the movement of bins, totes, racks, shelves and work-in-progress materials between production stages with autonomous mobile robots built for dynamic manufacturing environments.",
      image: {
        src: `${wipPath}hero-banner.webp`,
        alt: "ANSCER AR 650 robot with a mounted cobot arm beside an engine assembly line",
      },
      primaryCta,
      secondaryCta,
      stats: sharedStats,
    },
    overview: {
      kicker: "Overview",
      title: "Keep Work-In-Progress Moving Between Every Production Stage",
      image: {
        src: `${wipPath}overview.webp`,
        alt: "ANSCER AR 250 robot with a roller conveyor carrying boxed parts on a pallet past a production line",
      },
      paragraphs: [
        "Work-in-progress materials frequently move between assembly lines, machining centers, inspection stations, storage, and testing areas. When operators, carts, or forklifts handle these moves, production teams spend time coordinating transport instead of manufacturing.",
        "With autonomous WIP transport, the workflow can be reorganized around a simple principle:",
      ],
      callout: [
        { text: "People produce. " },
        { text: "Robots move", emphasis: true },
        { text: ". Software coordinates." },
      ],
      closing:
        "ANSCER AMRs create a connected material-flow layer that moves WIP materials where they are needed while providing greater visibility across production operations.",
    },
    problem: {
      kicker: "Problem",
      title: "When WIP Movement Slows Production Down",
      intro:
        "As production environments become more dynamic, moving partially completed materials between workstations can become a significant operational challenge.",
      // TODO(copy): body text for items 2–4 is collapsed in the design — waiting on the content team.
      items: [
        {
          title: "Disconnected Material Flow",
          copy: "Irregular movement between production stages can create delays and disrupt continuous production.",
          image: {
            src: `${wipPath}problem/problem-1.webp`,
            alt: "Production floor with conveyors and boxed parts staged between workstations",
          },
        },
        {
          title: "Repetitive Manual Transport",
          copy: "",
          image: {
            src: `${wipPath}problem/problem-2.webp`,
            alt: "Operator pushing a trolley of blue bins across a factory floor",
          },
        },
        {
          title: "Production Bottlenecks",
          copy: "",
          image: {
            src: `${wipPath}problem/problem-3.webp`,
            alt: "Operator waiting beside a rack of parts at a production workstation",
          },
        },
        {
          title: "Limited WIP Visibility",
          copy: "",
          image: {
            src: `${wipPath}problem/problem-4.webp`,
            alt: "Supervisor with a clipboard looking across a busy production floor",
          },
        },
      ],
    },
    solution: {
      kicker: "Solution",
      title: "From Manual WIP Movement To Connected Production Flow",
      intro:
        "Traditional WIP transport often depends on operators moving materials between production stages, creating unnecessary travel and coordination requirements.",
      workflowTitle: "Traditional Workflow",
      steps: [
        {
          title: "Production",
          copy: "WIP parts complete the first production stage, such as machining or assembly. Operators identify each batch and prepare it for transfer to the next work area.",
          image: {
            src: `${wipPath}solution/solution-1.webp`,
            alt: "Operator preparing machined parts at a CNC workstation",
          },
        },
        {
          title: "Manual transport",
          copy: "Operators collect WIP from the production line and move it by trolley or forklift to the buffer. Manual handling depends on staff availability and can delay the next operation.",
          image: {
            src: `${wipPath}solution/solution-2.webp`,
            alt: "Operator pushing a trolley of parts between machines",
          },
        },
        {
          title: "Buffer & Production",
          copy: "WIP waits in the buffer until the next workstation is ready. Operators then feed batches into the second production stage for further assembly, processing, or finishing.",
          image: {
            src: `${wipPath}solution/solution-3.webp`,
            alt: "Operator loading parts from a buffer rack into a workstation",
          },
        },
        {
          title: "Inspection",
          copy: "Inspectors check WIP quality after the second production stage. Accepted parts move to the next operation. Defects are recorded and sent for rework or further review.",
          image: {
            src: `${wipPath}solution/solution-4.webp`,
            alt: "Inspector checking a machined part at an inspection bench",
          },
        },
      ],
      closing:
        "ANSCER's autonomous robots automate WIP movement in manufacturing. The AR Series with Shelf Lifter or CLT modules transports materials between production cells, assembly lines, inspection, testing, and storage.",
    },
    process: {
      kicker: "Work-In-Progress Transport Workflow",
      title: "A Connected WIP Workflow From Task Generation To Delivery",
      intro:
        "WIP automation becomes more effective when robotic transport is connected to the systems already managing production operations.",
      image: {
        src: `${imagePath}warehouse/section-5.png`,
        alt: "Top-down facility layout showing an autonomous robot routing between storage racks and delivery points",
      },
      steps: [
        {
          title: "Task Generation",
          copy: "WIP transport requests are generated through MES, WMS or the manufacturing control system according to production requirements.",
        },
        {
          title: "Load Handover & Pickup",
          copy: "The required bin, tote, rack or WIP carrier is made available for robotic pickup, the AR Series uses the appropriate top module for pickup and transport.",
        },
        {
          title: "Intelligent Navigation",
          copy: "The robot navigates through production areas while responding to obstacles, traffic and changing operating conditions.",
        },
        {
          title: "Production Delivery",
          copy: "WIP materials are delivered to the designated production cell, workstation, inspection station or testing area.",
        },
        {
          title: "Task Completion",
          copy: "Transport status is communicated back to the connected system, providing visibility and enabling the next task to be assigned.",
        },
        {
          title: "Return Transport & Continuous Operation",
          copy: "Empty racks or return materials can be transported back automatically, and the robot becomes part of a repeatable production-flow cycle.",
        },
      ],
      cta: {
        text: "Let's identify where automated WIP transport can increase throughput, accuracy, and operational resilience.",
        label: "Talk to an expert",
        href: "/contact-us",
      },
    },
    portfolio: {
      kicker: "Product Portfolio",
      title: "Configure The Robot Around Your WIP",
      intro:
        "Different manufacturing workflows require different load-handling approaches. ANSCER's AR Series can be configured with suitable top modules to support different WIP carriers and production requirements.",
      items: [
        {
          name: "AR Series + Cobot",
          copy: "Designed for collaborative automation workflows through seamless cobot integration.",
          href: "/products/ar",
          image: {
            src: `${wipPath}product-portfolio/product-1.webp`,
            alt: "ANSCER AR 250 robot with a mounted cobot arm",
          },
        },
        {
          name: "AR Series + Belt Conveyor",
          copy: "Designed for flexible load transfer to and from workstations, enabling seamless integration with production.",
          href: "/products/ar",
          image: {
            src: `${wipPath}product-portfolio/product-2.webp`,
            alt: "ANSCER AR 250 robot with a belt conveyor top module",
          },
        },
        {
          name: "AR Series + Roller Conveyor",
          copy: "Designed for precise transfer of loads to and from workstations, enabling seamless integration with production.",
          href: "/products/ar",
          image: {
            src: `${wipPath}product-portfolio/product-3.webp`,
            alt: "ANSCER AR 250 robot with a roller conveyor top module",
          },
        },
      ],
    },
    applications: {
      kicker: "Application",
      title: "One Autonomous Platform. Multiple Production Workflows.",
      items: [
        industry.automotive(wipPath),
        industry.fmcg(wipPath),
        industry.manufacturing(wipPath),
        industry.electronics(wipPath),
      ],
    },
    impact: {
      kicker: "Operational Impact",
      title: "What Changes When WIP Movement Becomes Autonomous?",
      items: [
        {
          title: "Maintain continuous production flow",
          copy: "Automated transport keeps materials moving between manufacturing stages and helps reduce interruptions.",
        },
        {
          title: "Reduce manual material handling",
          copy: "Robots take over repetitive transportation so operators can focus on production and other higher-value activities.",
        },
        {
          title: "Minimize production delays",
          copy: "Timely movement of WIP materials helps reduce workstation waiting time and material-related bottlenecks.",
        },
        {
          title: "Improve workplace safety",
          copy: "Reducing repetitive manual movement and unnecessary forklift traffic can help create safer production environments.",
        },
        {
          title: "Improve material visibility",
          copy: "Connected software provides visibility into transport tasks, robot activity and WIP movement across the facility.",
        },
        {
          title: "Optimize internal logistics",
          copy: "AMRs coordinate material movement between production cells, inspection areas, testing zones and storage buffers.",
        },
        {
          title: "Improve space utilization",
          copy: "Organized autonomous movement helps reduce unnecessary accumulation and congestion around production areas.",
        },
        {
          title: "Scale with production demand",
          copy: "Additional robots can be deployed as production volumes, transport requirements or facility operations expand.",
        },
      ],
    },
    caseStudies: {
      title: "See WIP Transport Automation In Action",
      // TODO(links): enable once the case studies listing page exists.
      // viewAll: { label: "View all case studies", href: "/case-studies" },
    },
    faq: {
      title: "FAQ",
      items: [
        {
          question: "What is work-in-progress transport?",
          answer:
            "Work-in-progress transport is the movement of partially completed materials, components, bins, totes, racks and assemblies between different stages of a manufacturing process.",
        },
        {
          question: "What materials can ANSCER AMRs transport?",
          answer:
            "Depending on the configuration, the AR Series can transport bins, totes, trays, racks, shelves, material carriers and specialized WIP loads.",
        },
        {
          question: "Which top module is used for WIP transport?",
          answer:
            "The AR Series can be configured with a Shelf Lifter for mobile racks and shelves or a CLT top module for flexible transfer of bins, totes, trays and specialized carriers.",
        },
        {
          question: "Can WIP transport integrate with MES and WMS?",
          answer:
            "Yes. The solution can integrate with MES, WMS and manufacturing control systems to support task generation, monitoring and transport coordination.",
        },
        {
          question: "Can empty containers be transported automatically?",
          answer:
            "Yes. Empty bins, trays, racks and return materials can be included as part of the automated transport workflow.",
        },
        {
          question: "Can the robots operate around production workers?",
          answer:
            "The system is designed for operation within dynamic production environments, with navigation and obstacle-detection capabilities supporting movement around people and equipment.",
        },
      ],
    },
    cta: {
      title: "Keep Your Production Moving",
      copy: "Tell us about your production stages, WIP materials and internal material flow. Our automation team can help identify the right robotic configuration for your manufacturing operation.",
      label: "Book a demo",
      href: "/contact-us",
      image: footerBanner,
    },
  },
  "machine-tending": {
    slug: "machine-tending",
    hero: {
      title: "Autonomous Machine Tending For Continuous Production Flow",
      copy: "Automate the movement, loading and unloading of materials across machine cells with autonomous mobile robots and collaborative robotic handling built for modern manufacturing environments.",
      image: {
        src: `${machineTendingPath}hero-banner.webp`,
        alt: "ANSCER AR 250 robot carrying a box beside a CNC machine",
      },
      primaryCta,
      secondaryCta,
      stats: sharedStats,
    },
    overview: {
      kicker: "Overview",
      title: "Turn Machine Tending Into An Autonomous Workflow",
      image: {
        src: `${machineTendingPath}overview.webp`,
        alt: "ANSCER AR 650 robot parked in front of a CNC machining center",
      },
      paragraphs: [
        "Traditional machine tending requires operators to repeatedly move materials, load machines and unload finished components throughout production cycles.",
        "With autonomous transport and robotic handling, the workflow can be reorganized around a connected principle:",
      ],
      callout: [
        { text: "Robots move. " },
        { text: "Cobot handles", emphasis: true },
        { text: ". Software coordinates." },
      ],
      closing:
        "This creates a connected production flow where AMRs handle material movement, cobots perform repetitive loading and unloading, and operators can focus on activities that require greater human involvement.",
    },
    problem: {
      kicker: "Problem",
      title: "When Manual Machine Tending Slows Production",
      intro:
        "Machine tending grows harder as production, machines, and hours increase. Operators move materials repeatedly while machines may stay idle during loading and unloading. This leads to labor spent on repetitive tasks and machine use affected by manual steps.",
      // TODO(copy): body text for items 2–4 is collapsed in the design — waiting on the content team.
      items: [
        {
          title: "Repetitive Manual Handling",
          copy: "Operators repeatedly load raw materials and unload finished parts throughout production shifts.",
          image: {
            src: `${machineTendingPath}problem/problem-1.webp`,
            alt: "Operator loading parts from a bin into a machine at a workstation",
          },
        },
        {
          title: "Machine Idle Time",
          copy: "",
          image: {
            src: `${machineTendingPath}problem/problem-2.webp`,
            alt: "Idle machine cell with an empty roller conveyor",
          },
        },
        {
          title: "Operator Dependency",
          copy: "",
          image: {
            src: `${machineTendingPath}problem/problem-3.webp`,
            alt: "Operator manually working at a lathe",
          },
        },
        {
          title: "Safety & Ergonomic Strain",
          copy: "",
          image: {
            src: `${machineTendingPath}problem/problem-4.webp`,
            alt: "Operator lifting a heavy tray of metal parts beside a machine",
          },
        },
      ],
    },
    solution: {
      kicker: "Solution",
      title: "From Manual Machine Tending To Autonomous Production Flow",
      intro:
        "Traditional machine tending depends on operators to transport materials and manually load and unload production equipment, creating additional movement and operational dependencies.",
      workflowTitle: "Traditional Workflow",
      steps: [
        {
          title: "Material pickup & transport",
          copy: "Operators manually collect raw materials from storage or staging areas. They then transport these items to the machine cell using carts, pallet jacks or forklifts.",
          image: {
            src: `${machineTendingPath}solution/solution-1.webp`,
            alt: "Operator pushing a cart of metal stock across the shop floor",
          },
        },
        {
          title: "Machine loading",
          copy: "The operator carefully loads the material onto the CNC machine, ensuring precise alignment and secure clamping.",
          image: {
            src: `${machineTendingPath}solution/solution-2.webp`,
            alt: "Operator loading a metal part into a CNC lathe",
          },
        },
        {
          title: "Processing",
          copy: "The CNC machine executes the programmed cycle, performing milling, turning, or grinding operations.",
          image: {
            src: `${machineTendingPath}solution/solution-3.webp`,
            alt: "Operator watching a CNC machine run its cycle",
          },
        },
        {
          title: "Manual unloading",
          copy: "Once the cycle is complete, the operator manually removes the finished part from the machine, inspects it for quality, and transfers it to a staging area.",
          image: {
            src: `${machineTendingPath}solution/solution-4.webp`,
            alt: "Operator removing a finished part from a CNC machine",
          },
        },
      ],
      closing:
        "ANSCER's AR Series with Cobot Integration Top Module combines autonomous mobile transport with collaborative robotic handling to automate material movement and machine tending workflows.",
    },
    process: {
      kicker: "Machine Tending Workflow",
      title: "A Connected Workflow From Material Pickup To Finished Part",
      intro:
        "Machine tending automation works best when robotic movement, machine operations and material handling become part of one connected production workflow.",
      image: {
        src: `${imagePath}warehouse/section-5.png`,
        alt: "Top-down facility layout showing an autonomous robot routing between storage racks and delivery points",
      },
      steps: [
        {
          title: "Material Task Generation",
          copy: "Production or manufacturing systems generate material movement and machine-tending tasks according to production requirements.",
        },
        {
          title: "Material Pickup",
          copy: "The AMR collects raw materials or components from the designated storage or staging location.",
        },
        {
          title: "Machine Cell Delivery",
          copy: "The robot navigates autonomously to the assigned machine cell while responding to obstacles and changing production-floor conditions.",
        },
        {
          title: "Automated Machine Loading",
          copy: "The integrated cobot transfers the material or component from the AMR into the machine.",
        },
        {
          title: "Processing & Unloading",
          copy: "After the machining cycle, the cobot unloads the completed or semi-finished component and places it onto the designated handling position.",
        },
        {
          title: "Continuous Material Flow",
          copy: "The AMR transports the completed component to the next production stage, staging area or storage location, allowing the cycle to continue.",
        },
      ],
      cta: {
        text: "Let's identify where automated machine tending can increase throughput, accuracy, and operational resilience.",
        label: "Talk to an expert",
        href: "/contact-us",
      },
    },
    portfolio: {
      kicker: "Product Portfolio",
      title: "One Robotic Platform For Connected Machine Tending",
      intro:
        "Machine tending requires coordinated movement and handling across production cells. ANSCER's AR Series with Cobot Integration Top Module combines autonomous mobility with collaborative robotic handling to support these workflows.",
      items: [
        {
          name: "AR Series + Cobot",
          copy: "Designed for collaborative automation workflows through seamless cobot integration.",
          href: "/products/ar",
          image: {
            src: `${machineTendingPath}product-portfolio/product-1.webp`,
            alt: "ANSCER AR 250 robot with a mounted cobot arm",
          },
        },
      ],
    },
    applications: {
      kicker: "Application",
      title: "One Technology. Multiple Manufacturing Workflows.",
      items: [industry.automotive(machineTendingPath), industry.electronics(machineTendingPath)],
    },
    impact: {
      kicker: "Operational Impact",
      title: "What Changes When Machine Tending Becomes Autonomous?",
      items: [
        {
          title: "Improve machine utilization",
          copy: "Automated loading and unloading help reduce waiting time between production cycles and keep machines supplied with material.",
        },
        {
          title: "Reduce manual dependency",
          copy: "AMRs and cobots handle repetitive transportation and machine-loading tasks, allowing operators to focus on higher-value activities.",
        },
        {
          title: "Improve process consistency",
          copy: "Automated movement and handling support repeatable workflows and predictable material-transfer cycles.",
        },
        {
          title: "Improve workplace safety",
          copy: "Reducing repetitive manual interaction around production equipment can help create safer working environments.",
        },
        {
          title: "Support continuous production",
          copy: "Automated material movement and machine tending can support extended production operations with reduced manual intervention.",
        },
        {
          title: "Increase operational visibility",
          copy: "Connected automation provides visibility into robot missions, machine activity and material movement across production areas.",
        },
        {
          title: "Scale across machine cells",
          copy: "The solution can be deployed across multiple machines and production areas as manufacturing requirements evolve.",
        },
      ],
    },
    caseStudies: {
      title: "Machine Tending In Real Production",
      // TODO(links): enable once the case studies listing page exists.
      // viewAll: { label: "View all case studies", href: "/case-studies" },
    },
    faq: {
      title: "FAQ",
      items: [
        {
          question: "What is machine tending automation?",
          answer:
            "Machine tending automation uses robots to load raw materials or components into machines and unload completed or semi-finished parts after processing.",
        },
        {
          question: "Which machines can be automated?",
          answer:
            "Machine tending can be applied to workflows involving CNC machines, injection molding machines, laser cutting systems, press machines and other production equipment, depending on the application requirements.",
        },
        {
          question: "Can the AR Series work with a cobot?",
          answer:
            "Yes. The AR Series can be configured with a Cobot Integration Top Module to combine autonomous material transport with robotic loading and unloading.",
        },
        {
          question: "Can one system support multiple machines?",
          answer:
            "The solution can be designed to support material movement across multiple machine cells, depending on the workflow, payload, machine interface and production requirements.",
        },
        {
          question: "Does machine tending eliminate operators?",
          answer:
            "The objective is to automate repetitive transportation and handling tasks while allowing operators to focus on supervision, quality, setup and activities requiring human involvement.",
        },
        {
          question: "Can machine tending operate continuously?",
          answer:
            "Automated machine tending can support extended production operations by reducing dependency on manual material movement and repetitive loading/unloading activities.",
        },
      ],
    },
    cta: {
      title: "Let's Build A Smarter Machine Tending Workflow",
      copy: "Tell us about your machines, materials, production flow and operational requirements. Our automation team can help identify the right robotic approach for connecting material movement, machine loading and downstream production processes.",
      label: "Book a demo",
      href: "/contact-us",
      image: footerBanner,
    },
  },
  "waste-and-scrap-handling": {
    slug: "waste-and-scrap-handling",
    hero: {
      title: "Automate Waste & Scrap Movement Across Your Facility",
      copy: "Keep production areas cleaner and material flow uninterrupted with autonomous robots that collect and transport scrap, waste bins, rejected materials and production by-products.",
      image: {
        src: `${wastePath}hero-banner.webp`,
        alt: "ANSCER AR 1250 robot carrying a metal bin full of scrap",
      },
      primaryCta,
      secondaryCta,
      stats: sharedStats,
    },
    overview: {
      kicker: "Overview",
      title: "Turn Waste Movement Into An Autonomous Workflow",
      image: {
        src: `${wastePath}overview.webp`,
        alt: "ANSCER PSR G2G robot carrying a bin of packaging waste in a recycling area",
      },
      paragraphs: [
        "Manufacturing generates waste at every stage, from machining to assembly. When moved manually, operators waste time transporting bins instead of working on production.",
        "ANSCER automates this repetitive movement by connecting scrap generation, collection, transportation and disposal into a coordinated autonomous workflow.",
      ],
      callout: [
        { text: "Production generates. " },
        { text: "Robot collects", emphasis: true },
        { text: ". Software handles." },
      ],
      closing:
        "The result is a more organized material-flow process where waste is continuously moved away from production areas with minimal manual intervention.",
    },
    problem: {
      kicker: "Problem",
      title: "When Scrap Movement Disrupts Production",
      intro:
        "As production volumes increase, waste and scrap can accumulate quickly around machines, workstations and production lines. Manual collection creates additional movement, labor requirements and safety concerns.",
      // TODO(copy): body text for items 2–4 is collapsed in the design — waiting on the content team.
      items: [
        {
          title: "Scrap Accumulation",
          copy: "Uncollected scrap can build up around machines and workstations, creating clutter and disrupting production flow.",
          image: {
            src: `${wastePath}problem/problem-1.webp`,
            alt: "Metal scrap piled on the floor around a press brake",
          },
        },
        {
          title: "Manual Material Movement",
          copy: "",
          image: {
            src: `${wastePath}problem/problem-2.webp`,
            alt: "Operator pushing a heavy scrap cart across a factory floor",
          },
        },
        {
          title: "Safety Concerns",
          copy: "",
          image: {
            src: `${wastePath}problem/problem-3.webp`,
            alt: "Overflowing scrap bin with metal offcuts spilling onto the floor beside a machine",
          },
        },
        {
          title: "Internal Traffic",
          copy: "",
          image: {
            src: `${wastePath}problem/problem-4.webp`,
            alt: "Forklift moving a scrap bin through a busy production aisle",
          },
        },
      ],
    },
    solution: {
      kicker: "Solution",
      title: "From Scattered Scrap Collection To Autonomous Waste Flow",
      intro:
        "Traditional waste handling depends on operators, carts or forklifts to repeatedly collect and transport scrap between production areas and disposal or recycling zones.",
      workflowTitle: "Traditional Workflow",
      steps: [
        {
          title: "Scrap generation",
          copy: "Scrap and waste are generated as materials are cut or processed. Offcuts, chips, and rejected parts accumulate near equipment until operators clear the work area.",
          image: {
            src: `${wastePath}solution/solution-1.webp`,
            alt: "Operator at a machine with a scrap bin filling beside it",
          },
        },
        {
          title: "Manual collection",
          copy: "Operators manually gather scrap and waste from machines and work areas. They sort materials into bins, clear loose debris, and check for sharp or hazardous items.",
          image: {
            src: `${wastePath}solution/solution-2.webp`,
            alt: "Operator gathering metal scrap into a bin beside a machine",
          },
        },
        {
          title: "Manual transport",
          copy: "Workers move collected scrap and waste using carts or forklifts. They take loaded bins from production areas to storage or disposal points, making repeated trips as bins fill.",
          image: {
            src: `${wastePath}solution/solution-3.webp`,
            alt: "Operator pushing a loaded scrap cart through the factory",
          },
        },
        {
          title: "Disposal",
          copy: "Workers unload scrap and waste at disposal or recycling points. They empty bins and separate materials into the appropriate waste streams, then return empty bins for reuse.",
          image: {
            src: `${wastePath}solution/solution-4.webp`,
            alt: "Operator emptying a scrap cart into a recycling container",
          },
        },
      ],
      closing:
        "ANSCER's robots can collect scrap bins, waste containers, totes and rejected materials from designated points and transport them autonomously to recycling, disposal or centralized collection areas.",
    },
    process: {
      kicker: "Waste & Scrap Handling Workflow",
      title: "A Continuous Workflow From Scrap Generation To Disposal",
      intro:
        "Waste & scrap handling automation connects production areas with collection and disposal points, allowing waste movement to become part of the facility's broader material-flow process.",
      image: {
        src: `${imagePath}warehouse/section-5.png`,
        alt: "Top-down facility layout showing an autonomous robot routing between storage racks and delivery points",
      },
      steps: [
        {
          title: "Scrap Generation",
          copy: "Waste, rejected materials and production scrap are generated during manufacturing operations.",
        },
        {
          title: "Pickup Request",
          copy: "A collection task is initiated manually, automatically or via connected MES/WMS systems based on operational requirements.",
        },
        {
          title: "Autonomous Arrival & Handover",
          copy: "The AR Series navigates to the collection point, where the scrap bin, tote or waste container is loaded via a roller or belt conveyor.",
        },
        {
          title: "Autonomous Transport",
          copy: "The AMR transports collected waste through the facility, managing navigation, obstacles and traffic conditions.",
        },
        {
          title: "Destination Delivery & Unloading",
          copy: "At the recycling, disposal or central waste collection area, the roller or belt conveyor transfers the container to the receiving system or area.",
        },
        {
          title: "Next Task",
          copy: "After delivery, the AMR proceeds to its next assigned collection task, supporting continuous waste movement.",
        },
      ],
      cta: {
        text: "Let's identify where automated waste & scrap handling can increase throughput, accuracy, and operational resilience.",
        label: "Talk to an expert",
        href: "/contact-us",
      },
    },
    portfolio: {
      kicker: "Product Portfolio",
      title: "Choose The Right Robot For Your Waste & Scrap Handling",
      intro:
        "Waste and scrap handling requires timely collection and movement of discarded materials across production areas. ANSCER's robots support autonomous transport of waste and scrap bins, helping reduce manual handling and keep workspaces clear.",
      items: [
        {
          name: "AR Series + Shelf Lifter",
          copy: "Designed for lifting and transporting a variety of payloads in dense layouts with dynamic material flows.",
          href: "/products/ar",
          image: {
            src: `${wastePath}product-portfolio/product-1.webp`,
            alt: "ANSCER AR 250 robot with a shelf lifter module",
          },
        },
        {
          name: "PSR G2G",
          copy: "A heavy-duty pallet handling AMR for automated ground-to-ground transport of open pallets.",
          href: "/products/psr/psrg2g",
          image: {
            src: `${wastePath}product-portfolio/product-2.webp`,
            alt: "ANSCER PSR G2G autonomous pallet robot",
          },
        },
        {
          name: "ATR 1000",
          copy: "Designed for optimization of material flow with 360° on-the-spot rotation for precise load orientation.",
          href: "/products/ar/atr1000",
          image: {
            src: `${wastePath}product-portfolio/product-3.webp`,
            alt: "ANSCER ATR 1000 autonomous transport robot",
          },
        },
      ],
    },
    applications: {
      kicker: "Application",
      title: "One Autonomous Platform. Multiple Manufacturing Environments.",
      items: [industry.automotive(wastePath), industry.electronics(wastePath)],
    },
    impact: {
      kicker: "Operational Impact",
      title: "What Changes When Waste Movement Becomes Autonomous?",
      items: [
        {
          title: "Reduce manual handling",
          copy: "Automate repetitive scrap transportation so production teams can focus on higher-value manufacturing activities.",
        },
        {
          title: "Keep production areas cleaner",
          copy: "Continuous waste collection helps prevent scrap accumulation around machines, workstations and production lines.",
        },
        {
          title: "Improve workplace safety",
          copy: "Reduce repetitive manual handling and unnecessary forklift movement associated with internal waste transportation.",
        },
        {
          title: "Support production continuity",
          copy: "Move scrap away from production areas before accumulation interferes with machines, operators or material flow.",
        },
        {
          title: "Improve collection efficiency",
          copy: "Automated task allocation and repeatable transport routes create a more consistent waste collection process.",
        },
        {
          title: "Increase operational visibility",
          copy: "Connected software provides visibility into robot missions, collection status, task progress and fleet activity.",
        },
        {
          title: "Scale across production",
          copy: "Deploy the solution across multiple production lines, departments and facilities as waste-handling requirements grow.",
        },
      ],
    },
    caseStudies: {
      title: "Autonomous Waste & Scrap Handling In Action",
      // TODO(links): enable once the case studies listing page exists.
      // viewAll: { label: "View all case studies", href: "/case-studies" },
    },
    faq: {
      title: "FAQ",
      items: [
        {
          question: "What types of containers can the robot handle for waste and scrap transportation?",
          answer:
            "The robots can be configured to transport compatible scrap bins, waste containers, totes, rejected products and other production materials based on payload and handling requirements.",
        },
        {
          question: "How does the robot collect scrap from production areas?",
          answer:
            "The robot travels to the designated collection point, where the scrap bin or container is transferred onto the AR Series using the defined loading interface.",
        },
        {
          question: "Can waste collection be scheduled?",
          answer:
            "Yes. Waste collection tasks can be structured as scheduled or on-demand missions depending on the facility's operational requirements and system integration.",
        },
        {
          question: "Can the robots integrate with manufacturing systems?",
          answer:
            "The solution can be connected with relevant manufacturing, warehouse, conveyor and automation systems depending on the required workflow and integration architecture.",
        },
        {
          question: "Can the solution work around people and other equipment?",
          answer:
            "The AR Series is designed for dynamic manufacturing environments and can navigate around changing operating conditions, obstacles and facility traffic.",
        },
        {
          question: "Can the system scale across multiple production lines?",
          answer:
            "Yes. The solution can be expanded across production lines, departments and facilities according to the required waste-handling capacity and workflow.",
        },
      ],
    },
    cta: {
      title: "Keep Production Moving. Let Robots Handle The Waste.",
      copy: "Automate repetitive scrap and waste transportation across your manufacturing facility while keeping production areas cleaner, safer and more organized.",
      label: "Book a demo",
      href: "/contact-us",
      image: footerBanner,
    },
  },
} satisfies Record<string, ManufacturingSolutionPageData>;

export type ManufacturingSolutionSlug = keyof typeof manufacturingSolutions;
