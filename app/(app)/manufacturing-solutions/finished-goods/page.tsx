import type { Metadata } from "next";
import { ManufacturingSolutionPage } from "../../components/manufacturing-solutions/ManufacturingSolutionPage";
import { manufacturingSolutions } from "../../components/manufacturing-solutions/manufacturing-solutions-data";

const data = manufacturingSolutions["finished-goods"];

export const metadata: Metadata = {
  title: "Autonomous Finished Goods Movement Robots | ANSCER",
  description:
    "Move finished goods from the end of the line to storage, staging and dispatch with ANSCER autonomous mobile robots.",
};

export default function FinishedGoodsPage() {
  return <ManufacturingSolutionPage data={data} />;
}
