import type { Metadata } from "next";
import { IndustryPage } from "../../components/industries/IndustryPage";
import { industries } from "../../components/industries/industries-data";

const data = industries.manufacturing;

export const metadata: Metadata = {
  title: "Manufacturing Material Handling Automation | ANSCER",
  description:
    "Keep manufacturing moving with ANSCER AMRs for line-side replenishment, work-in-progress and finished goods movement, pallet handling, machine tending and scrap handling.",
};

export default function ManufacturingPage() {
  return <IndustryPage data={data} />;
}
