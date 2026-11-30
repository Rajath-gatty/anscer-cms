import { CaseStudyCarousel } from "../../components/case-studies/CaseStudyCarousel";
import { caseStudies } from "../_data/manufacturing-data";

/** CMS case studies tagged with the Manufacturing industry; renders nothing until one exists. */
export function ManufacturingCaseStudies() {
  return (
    <CaseStudyCarousel
      {...caseStudies}
      filter={{ field: "industries", value: "manufacturing" }}
    />
  );
}
