export type NavItem = { href: string; label: string };

/** Primary host (decided 2026-11-28). The bare domain 308-redirects here, so canonicals must never use it. */
export const PRIMARY_SITE_URL = "https://www.zenvyqlabs.com";

/**
 * Normalises the configured site URL: trims trailing slashes and rewrites the bare zenvyqlabs.com host
 * (or plain http) to the www primary, so a stale NEXT_PUBLIC_SITE_URL cannot reintroduce redirecting canonicals.
 */
export function canonicalSiteUrl(raw: string | undefined): string {
  if (!raw) return PRIMARY_SITE_URL;
  try {
    const u = new URL(raw);
    if (u.hostname === "zenvyqlabs.com" || u.hostname === "www.zenvyqlabs.com") return PRIMARY_SITE_URL;
    return `${u.protocol}//${u.host}${u.pathname}`.replace(/\/+$/, "");
  } catch {
    return PRIMARY_SITE_URL;
  }
}

export const site = {
  name: "Zenvyq Labs",
  tagline: "Build Better. Automate Smarter.",
  description: "Zenvyq Labs is a technology and digital solutions business helping companies improve their digital presence, streamline operations and implement useful technology.",
  url: canonicalSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  founder: { name: "Om Langade", title: "Founder, Zenvyq Labs" },
  email: "hello@zenvyqlabs.com",
  whatsappDisplay: "+91 92267 34874",
  whatsappUrl: process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "https://wa.me/919226734874",
  github: "https://github.com/Omlangade21",
  portfolio: "https://omlangade21.github.io/portfolio/",
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
  /**
   * Zenvyq Media (YouTube). Channel ID resolved from the supplied handle on 2026-11-28 and cross-checked
   * against the channel's public RSS feed (title "Zenvyq Media"). See docs/phase2/repository-and-deployment.md.
   */
  media: {
    name: "Zenvyq Media",
    channelId: "UChoDQl4nQWf-rkYMSRdvTIA",
    channelUrl: "https://www.youtube.com/@zenvyq-media",
    subscribeUrl: "https://www.youtube.com/@zenvyq-media?sub_confirmation=1",
  },
  /**
   * Primary navigation. Only list routes that exist: tests/routes.test.ts fails the build check otherwise.
   * "Media" (/media) is added in Phase D once the page ships.
   */
  nav: [
    { href: "/services", label: "Services" }, { href: "/projects", label: "Projects" },
    { href: "/about", label: "About" }, { href: "/careers", label: "Careers" }, { href: "/contact", label: "Contact" },
  ] satisfies NavItem[],
} as const;
