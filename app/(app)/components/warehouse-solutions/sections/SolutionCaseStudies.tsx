import { CaseStudyCarousel } from "../../case-studies/CaseStudyCarousel";
import type { WarehouseSolutionData } from "../warehouse-solutions-data";

/** CMS case studies tagged with this solution; renders nothing until at least one exists. */
export function SolutionCaseStudies({ data }: { data: WarehouseSolutionData }) {
  return (
    <CaseStudyCarousel
      {...data.caseStudies}
      filter={{ field: "solutions", value: data.slug }}
    />
  );
}
