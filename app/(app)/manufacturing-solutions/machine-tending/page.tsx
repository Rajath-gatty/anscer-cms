import type { Metadata } from "next";
import { ManufacturingSolutionPage } from "../../components/manufacturing-solutions/ManufacturingSolutionPage";
import { manufacturingSolutions } from "../../components/manufacturing-solutions/manufacturing-solutions-data";

const data = manufacturingSolutions["machine-tending"];

export const metadata: Metadata = {
  title: `${data.hero.title} | ANSCER`,
  description: data.hero.copy,
};

export default function MachineTendingPage() {
  return <ManufacturingSolutionPage data={data} />;
}
