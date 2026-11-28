/**
 * Copy approval register (Phase B). Every block of NEW wording is listed here with `approved: false`
 * until the founder signs it off. While unapproved:
 *  - the block renders with a visible "Draft copy" marker (<DraftMark />), and
 *  - `npm run release-check` fails, so drafts cannot be released by accident.
 * FAQPage structured data is emitted only when `faq` is approved (the answers must match the page).
 */
export const drafts = {
  heroSupport: { approved: false, where: "Homepage hero supporting line" },
  problems: { approved: false, where: "Homepage “Problems we solve”" },
  serviceDetails: { approved: false, where: "Service use cases and “Enquire about” lists (all five services)" },
  consulting: { approved: false, where: "Technology Consulting & Custom Solutions service copy" },
  process: { approved: false, where: "Five-step process wording (Refine and Deliver are new)" },
  media: { approved: false, where: "Homepage Zenvyq Media section" },
  faq: { approved: false, where: "Homepage FAQ questions and answers" },
  founderStory: { approved: false, where: "About: first-person founder story" },
  whyExists: { approved: false, where: "About: “Why Zenvyq Labs exists”" },
  aboutHero: { approved: false, where: "About page heading" },
} as const;

export type DraftKey = keyof typeof drafts;
export const isApproved = (k: DraftKey) => drafts[k].approved;
export const pendingDrafts = () => (Object.keys(drafts) as DraftKey[]).filter((k) => !drafts[k].approved);
