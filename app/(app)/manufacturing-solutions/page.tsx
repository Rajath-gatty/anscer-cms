import type { Metadata } from "next";
import { MaterialChallengesSection } from "./_components/MaterialChallengesSection";
import { AutonomousWorkflowsSection } from "./_components/AutonomousWorkflowsSection";
import { ExpertCtaBanner } from "./_components/ExpertCtaBanner";
import { OperationFitSection } from "./_components/OperationFitSection";
import { OperationalValueSection } from "./_components/OperationalValueSection";
import { MaterialFlowSection } from "./_components/MaterialFlowSection";
import { ManufacturingFaqSection } from "./_components/ManufacturingFaqSection";
import { ManufacturingCaseStudies } from "./_components/ManufacturingCaseStudies";
import { ManufacturingCta } from "./_components/ManufacturingCta";
import { ManufacturingHero } from "./_components/ManufacturingHero";
import { ManufacturingIndustriesSection } from "./_components/ManufacturingIndustriesSection";
import { ManufacturingWorkflowsSection } from "./_components/ManufacturingWorkflowsSection";

export const metadata: Metadata = {
  title: "Manufacturing Automation | ANSCER",
  description:
    "Automate the movement of cases, pallets and trolleys across your manufacturing unit with AMRs, pallet stackers and AGVs.",
};

export default function ManufacturingPage() {
  return (
    <main className="bg-[#fafafa] text-[#011f40]">
      <ManufacturingHero />
      <MaterialFlowSection />
      <MaterialChallengesSection />
      <AutonomousWorkflowsSection />
      <ExpertCtaBanner />
      <ManufacturingWorkflowsSection />
      <OperationalValueSection />
      <ManufacturingIndustriesSection />
      <OperationFitSection />
      <ManufacturingCaseStudies />
      <ManufacturingFaqSection />
      <ManufacturingCta />
    </main>
  );
}
