import type { Metadata } from "next";
import { IndustryPage } from "../../components/industries/IndustryPage";
import { industries } from "../../components/industries/industries-data";

const data = industries.fmcg;

export const metadata: Metadata = {
  title: "FMCG Material Handling Automation | ANSCER",
  description:
    "Keep FMCG operations moving with ANSCER AMRs and AGVs for put away, cross-docking, case picking, pallet handling and line-side replenishment.",
};

export default function FmcgPage() {
  return <IndustryPage data={data} />;
}
