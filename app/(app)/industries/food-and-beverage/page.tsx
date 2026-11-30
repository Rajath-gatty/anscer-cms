import type { Metadata } from "next";
import { IndustryPage } from "../../components/industries/IndustryPage";
import { industries } from "../../components/industries/industries-data";

const data = industries["food-and-beverage"];

export const metadata: Metadata = {
  title: "Food & Beverage Material Handling Automation | ANSCER",
  description:
    "Keep food and beverage operations moving with ANSCER AMRs for case picking, put away, cross-docking and point-to-point material transfer.",
};

export default function FoodAndBeveragePage() {
  return <IndustryPage data={data} />;
}
