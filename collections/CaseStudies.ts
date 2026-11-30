import type { CollectionConfig } from "payload";

export const CaseStudies: CollectionConfig = {
  slug: "case-studies",
  admin: {
    useAsTitle: "title",
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  versions: {
    drafts: true
  },
  fields: [
    {
      name: "title",
      label: "Title",
      type: "text",
      required: true,
    },
    {
      name: "url",
      label: "URL",
      type: "text",
      required: true
    },
    {
      name: "image",
      label: "Image",
      type: "upload",
      relationTo: "media",
       required: true
    },
    {
      name: "logo",
      label: "Logo",
      type: "upload",
      relationTo: "media",
       required: true
    },
    {
      name: "description",
      label: "Description",
      type: "text",
       required: true
    },
      {
      name: 'caseStudy',
      label: 'Case Study For',
      required: true,
      type: 'select',
      options: [
        { label: 'AR 250', value: 'ar-250' },
        { label: 'AR 500', value: 'ar-500' },
        { label: 'AR 650', value: 'ar-650' },
        { label: 'AR 1250', value: 'ar-1250' },
        { label: 'ATR 1000', value: 'atr-1000' },
        { label: 'PSR G2G', value: 'psr-g2g' },
        { label: 'PSR 2000', value: 'psr-2000' },
        { label: 'PSR 2000R', value: 'psr-2000r' },
        { label: 'PSR 1000R', value: 'psr-1000r' },
        { label: 'LBR 500', value: 'lbr-500' },
        { label: 'GPR 1000', value: 'gpr-1000' },
        { label: 'AGV 100', value: 'agv-100' },
      ]
    },
    {
      name: 'industries',
      label: 'Industries',
      type: 'select',
      hasMany: true,
      admin: {
        description: 'Industry pages this case study appears on.',
      },
      // Values must match the industry page slugs in industries-data.ts.
      options: [
        { label: 'Automotive', value: 'automotive' },
        { label: 'FMCG', value: 'fmcg' },
        { label: 'Food & Beverage', value: 'food-and-beverage' },
        { label: 'Manufacturing', value: 'manufacturing' },
        { label: 'Warehousing & 3PL', value: 'warehousing-3pl' },
        { label: 'Electrical & Electronics', value: 'electrical-electronics' },
        { label: 'Pharmaceuticals', value: 'pharmaceuticals' },
        { label: 'White Goods', value: 'white-goods' },
      ],
    },
    {
      name: 'solutions',
      label: 'Solutions',
      type: 'select',
      hasMany: true,
      admin: {
        description: 'Solution pages this case study appears on.',
      },
      // Values must match the slugs in warehouse-solutions-data.ts and manufacturing-solutions-data.ts.
      options: [
        { label: 'Case Picking', value: 'case-picking' },
        { label: 'Put Away', value: 'put-away' },
        { label: 'Cross Docking', value: 'cross-docking' },
        { label: 'Line-Side Delivery', value: 'line-side-delivery' },
        { label: 'End-of-Line Movement', value: 'end-of-line-movement' },
        { label: 'Point-to-Point Movement', value: 'point-to-point-movement' },
        { label: 'Work-in-Progress Movement', value: 'work-in-progress' },
        { label: 'Finished Goods Movement', value: 'finished-goods' },
        { label: 'Line-Side Replenishment', value: 'line-side-replenishment' },
        { label: 'Pallet & Heavy Load Handling', value: 'pallet-and-heavy-load-handling' },
        { label: 'Machine Tending', value: 'machine-tending' },
        { label: 'Waste & Scrap Handling', value: 'waste-and-scrap-handling' },
      ],
    },
    {
      name: 'featured',
      label: 'Featured',
      type: 'checkbox',
    }
  ],
};
