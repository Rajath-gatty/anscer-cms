import type { Metadata } from "next";
import { IndustryPage } from "../../components/industries/IndustryPage";
import { industries } from "../../components/industries/industries-data";

const data = industries["electrical-electronics"];

export const metadata: Metadata = {
  title: "Electronics Manufacturing Automation | ANSCER",
  description:
    "Keep electronics manufacturing moving with ANSCER AMRs for line-side replenishment, WIP transport, finished goods movement, machine tending and pallet handling.",
};

export default function ElectronicsPage() {
  return <IndustryPage data={data} />;
}
