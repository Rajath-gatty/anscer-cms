import type { Metadata } from "next";
import { ManufacturingSolutionPage } from "../../components/manufacturing-solutions/ManufacturingSolutionPage";
import { manufacturingSolutions } from "../../components/manufacturing-solutions/manufacturing-solutions-data";

const data = manufacturingSolutions["waste-and-scrap-handling"];

export const metadata: Metadata = {
  title: `${data.hero.title} | ANSCER`,
  description: data.hero.copy,
};

export default function WasteAndScrapHandlingPage() {
  return <ManufacturingSolutionPage data={data} />;
}
