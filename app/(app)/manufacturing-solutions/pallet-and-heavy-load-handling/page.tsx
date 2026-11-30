import type { Metadata } from "next";
import { ManufacturingSolutionPage } from "../../components/manufacturing-solutions/ManufacturingSolutionPage";
import { manufacturingSolutions } from "../../components/manufacturing-solutions/manufacturing-solutions-data";

const data = manufacturingSolutions["pallet-and-heavy-load-handling"];

export const metadata: Metadata = {
  title: "Autonomous Pallet & Heavy Load Handling Robots | ANSCER",
  description:
    "Move pallets and heavy loads between receiving, storage, production and dispatch with ANSCER autonomous robots, reducing forklift traffic.",
};

export default function PalletHeavyLoadHandlingPage() {
  return <ManufacturingSolutionPage data={data} />;
}
