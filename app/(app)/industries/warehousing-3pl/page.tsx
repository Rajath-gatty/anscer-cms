import type { Metadata } from "next";
import { IndustryPage } from "../../components/industries/IndustryPage";
import { industries } from "../../components/industries/industries-data";

const data = industries["warehousing-3pl"];

export const metadata: Metadata = {
  title: "3PL Warehouse Automation | ANSCER",
  description:
    "Keep 3PL logistics moving with ANSCER AMRs and AGVs for case picking, put away, cross-docking and point-to-point material transfer.",
};

export default function Warehousing3plPage() {
  return <IndustryPage data={data} />;
}
