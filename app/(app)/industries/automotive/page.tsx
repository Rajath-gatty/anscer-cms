import type { Metadata } from "next";
import { IndustryPage } from "../../components/industries/IndustryPage";
import { industries } from "../../components/industries/industries-data";

const data = industries.automotive;

export const metadata: Metadata = {
  title: "Automotive Material Handling Automation | ANSCER",
  description:
    "Keep automotive production moving with ANSCER AMRs and AGVs for line-side delivery, work-in-progress, kitting and finished-goods movement.",
};

export default function AutomotivePage() {
  return <IndustryPage data={data} />;
}
