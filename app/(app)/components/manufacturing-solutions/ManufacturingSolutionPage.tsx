import {
  WarehouseSolutionPage,
  type WarehouseSolutionSectionKey,
} from "../warehouse-solutions/WarehouseSolutionPage";
import type { ManufacturingSolutionPageData } from "./manufacturing-solutions-data";

/**
 * Template for every `/manufacturing-solutions/*` page. The design uses the
 * same sections as the warehouse solution pages, so it renders through that
 * template; pages pass `sections` to reorder or drop sections.
 */
export function ManufacturingSolutionPage({
  data,
  sections,
}: {
  data: ManufacturingSolutionPageData;
  sections?: WarehouseSolutionSectionKey[];
}) {
  return <WarehouseSolutionPage data={data} sections={sections} />;
}
