// The few settings SJ may need to change. Everything else reads from here.
export const SITE = {
  name: 'Detroit Innovation Record',
  short: 'DIR',
  url: 'https://detroitinnovationrecord.com', // change if the domain differs
  contactEmail: 'records@detroitinnovationrecord.com', // e.g. records@detroitmediainnovation.com
  publisher: 'Detroit Media and Innovation Lab',
  publisherUrl: 'https://detroitmediainnovation.com',
  founder: 'Sorilbran Stone',
  // Nothing dated before this counts. Earlier records show as "Earlier record".
  recordStart: '2026-11-01',
  // The day the site went live and the first records were published.
  firstPublished: '2026-11-23',
  description:
    "A free public archive of dated, sourced milestones from Detroit's founder and business ecosystem.",
};

// The three types the pilot leads with get the big tiles on the home page.
export const PILOT_TYPES = ['launch', 'cohort', 'funding'] as const;

export const TYPES = {
  launch: { label: 'Launch', plural: 'Launches', blurb: 'Products, services and locations that went to market' },
  cohort: { label: 'Cohort or program', plural: 'Cohorts and programs', blurb: 'Accepted into an accelerator, cohort or fellowship' },
  funding: { label: 'Funding', plural: 'Funding', blurb: 'Grants, investments, loans and prizes from a named source' },
  'selected-participation': { label: 'Selected participation', plural: 'Selected participation', blurb: 'Chosen to pitch, speak, present or demo' },
  award: { label: 'Award or recognition', plural: 'Awards and recognition', blurb: 'A named honor from a named body' },
  partnership: { label: 'Partnership', plural: 'Partnerships', blurb: 'A formal agreement with a named organization' },
  growth: { label: 'Growth', plural: 'Growth', blurb: 'A contract or expansion with a named counterparty' },
  workshop: { label: 'Workshop', plural: 'Workshops', blurb: 'Workshops, classes and trainings hosted for Detroit founders' },
} as const;

// Ledger lanes: plain-language groups on the home page ledger, each with its own page at /records/<slug>/.
export const LANES = {
  'store-opening': { slug: 'store-openings', plural: 'Store openings', blurb: 'Shops, studios and storefronts that opened their doors' },
  'restaurant-opening': { slug: 'restaurant-openings', plural: 'Restaurant openings', blurb: 'Restaurants, cafes, bars and food spots that opened' },
  'product-launch': { slug: 'product-launches', plural: 'Product launches', blurb: 'Products, apps and services that went to market' },
  'creative-project': { slug: 'creative-projects', plural: 'Creative projects', blurb: 'Art, music, film, galleries and the people making them, whatever the milestone' },
} as const;
export type Lane = keyof typeof LANES;

export type RecordType = keyof typeof TYPES;
export const TYPE_KEYS = Object.keys(TYPES) as RecordType[];

export const STATUS = {
  'both-sides': { label: 'Both sides documented', cls: 'both' },
  'one-side': { label: 'One side documented', cls: 'one' },
  'launch-verified': { label: 'Launch verified', cls: 'launch' },
} as const;
