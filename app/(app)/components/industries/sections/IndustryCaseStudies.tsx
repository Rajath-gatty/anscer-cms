import { CaseStudyCarousel } from "../../case-studies/CaseStudyCarousel";
import type { IndustryData } from "../industries-data";

/** CMS case studies tagged with this industry; renders nothing until at least one exists. */
export function IndustryCaseStudies({ data }: { data: IndustryData }) {
  return (
    <CaseStudyCarousel
      {...data.caseStudies}
      filter={{ field: "industries", value: data.slug }}
    />
  );
}
