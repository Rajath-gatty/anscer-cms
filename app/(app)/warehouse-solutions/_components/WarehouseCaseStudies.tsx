import { CaseStudyCarousel } from "../../components/case-studies/CaseStudyCarousel";
import { caseStudies } from "../_data/warehouse-data";

/** CMS case studies tagged with the Warehousing & 3PL industry; renders nothing until one exists. */
export function WarehouseCaseStudies() {
  return (
    <CaseStudyCarousel
      {...caseStudies}
      filter={{ field: "industries", value: "warehousing-3pl" }}
    />
  );
}
