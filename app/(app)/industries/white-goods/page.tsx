import type { Metadata } from "next";
import { IndustryPage } from "../../components/industries/IndustryPage";
import { industries } from "../../components/industries/industries-data";

const data = industries["white-goods"];

export const metadata: Metadata = {
  title: "White Goods Material Handling Automation | ANSCER",
  description:
    "Keep white goods flowing with ANSCER AMRs and AGVs for cross-docking, case picking and point-to-point transfer of bulky materials, pallets and finished appliances.",
};

export default function WhiteGoodsPage() {
  return <IndustryPage data={data} />;
}
