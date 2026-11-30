import type { ComponentType } from "react";
import type { IndustryData, IndustryPageData } from "./industries-data";
import { IndustryBenefits } from "./sections/IndustryBenefits";
import { IndustryCapabilities } from "./sections/IndustryCapabilities";
import { IndustryCaseStudies } from "./sections/IndustryCaseStudies";
import { IndustryCta } from "./sections/IndustryCta";
import { IndustryFaq } from "./sections/IndustryFaq";
import { IndustryHero } from "./sections/IndustryHero";
import { IndustryWorkflows } from "./sections/IndustryWorkflows";

export type IndustrySectionKey =
  | "hero"
  | "benefits"
  | "workflows"
  | "capabilities"
  | "caseStudies"
  | "faq"
  | "cta";

export const defaultIndustrySectionOrder: IndustrySectionKey[] = [
  "hero",
  "benefits",
  "workflows",
  "capabilities",
  "caseStudies",
  "faq",
  "cta",
];

const industrySections: Record<
  IndustrySectionKey,
  ComponentType<{ data: IndustryData }>
> = {
  hero: IndustryHero,
  benefits: IndustryBenefits,
  workflows: IndustryWorkflows,
  capabilities: IndustryCapabilities,
  caseStudies: IndustryCaseStudies,
  faq: IndustryFaq,
  cta: IndustryCta,
};

export function IndustryPage({
  data,
  sections = defaultIndustrySectionOrder,
}: {
  data: IndustryPageData;
  sections?: IndustrySectionKey[];
}) {
  // Section keys mirror data keys, so a section renders only when its data exists.
  const presentSections = sections.filter((key) => data[key] != null);
  // Safe: every section left in `presentSections` has its data defined.
  const fullData = data as IndustryData;

  return (
    <main className="bg-[#fafafa] text-brand-navy">
      {presentSections.map((sectionKey) => {
        const Section = industrySections[sectionKey];
        return <Section key={sectionKey} data={fullData} />;
      })}
    </main>
  );
}
