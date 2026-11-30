import type { Metadata } from "next";
import { ManufacturingSolutionPage } from "../../components/manufacturing-solutions/ManufacturingSolutionPage";
import { manufacturingSolutions } from "../../components/manufacturing-solutions/manufacturing-solutions-data";

const data = manufacturingSolutions["line-side-replenishment"];

export const metadata: Metadata = {
  title: "Autonomous Line-Side Replenishment Robots | ANSCER",
  description:
    "Keep production and packing lines supplied with materials, components and packaging using ANSCER autonomous mobile robots.",
};

export default function LineSideReplenishmentPage() {
  return <ManufacturingSolutionPage data={data} />;
}
