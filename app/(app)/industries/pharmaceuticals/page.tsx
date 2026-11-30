import type { Metadata } from "next";
import { IndustryPage } from "../../components/industries/IndustryPage";
import { industries } from "../../components/industries/industries-data";

const data = industries.pharmaceuticals;

export const metadata: Metadata = {
  title: "Pharmaceutical Material Handling Automation | ANSCER",
  description:
    "Keep pharmaceutical material flow moving with ANSCER AMRs for finished goods movement, pallet handling and warehouse transfer across production, storage and dispatch.",
};

export default function PharmaceuticalsPage() {
  return <IndustryPage data={data} />;
}
