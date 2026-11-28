/**
 * Copy approval register (Phase B). Every block of NEW wording is listed here with `approved: true`
 * until the founder signs it off. While unapproved:
 *  - the block renders with a visible "Draft copy" marker (<DraftMark />), and
 *  - `npm run release-check` fails, so drafts cannot be released by accident.
 * FAQPage structured data is emitted only when `faq` is approved (the answers must match the page).
 */
export const drafts = {
  heroSupport: { approved: true, where: "Homepage hero supporting line" },
  problems: { approved: true, where: "Homepage “Problems we solve”" },
  serviceDetails: { approved: true, where: "Service use cases and “Enquire about” lists (all five services)" },
  consulting: { approved: true, where: "Technology Consulting & Custom Solutions service copy" },
  process: { approved: true, where: "Five-step process wording (Refine and Deliver are new)" },
  media: { approved: true, where: "Homepage Zenvyq Media section" },
  faq: { approved: true, where: "Homepage FAQ questions and answers" },
  founderStory: { approved: true, where: "About: first-person founder story" },
  whyExists: { approved: true, where: "About: “Why Zenvyq Labs exists”" },
  aboutHero: { approved: true, where: "About page heading" },
} as const;

export type DraftKey = keyof typeof drafts;
export const isApproved = (k: DraftKey) => drafts[k].approved;
export const pendingDrafts = () => (Object.keys(drafts) as DraftKey[]).filter((k) => !drafts[k].approved);
