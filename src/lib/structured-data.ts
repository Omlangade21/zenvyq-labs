import { site } from "@/config/site";
import { services } from "@/data/content";

/**
 * Schema.org JSON-LD builders. Rules: only true, already-published facts; absolute www URLs;
 * no ratings, reviews, prices, addresses or client claims.
 */
export const ids = {
  org: `${site.url}/#organization`,
  website: `${site.url}/#website`,
  founder: `${site.url}/#founder`,
};
export const siteDescription =
  "Zenvyq Labs builds modern websites, practical AI solutions, business automation and custom software, and offers technology consulting for growing businesses.";

export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": ids.org,
        name: site.name,
        url: `${site.url}/`,
        slogan: site.tagline,
        description: siteDescription,
        email: site.email,
        logo: { "@type": "ImageObject", url: `${site.url}/brand/zenvyq-logo.png` },
        image: `${site.url}/brand/zenvyq-logo.png`,
        founder: { "@id": ids.founder },
        knowsAbout: services.map((s) => s.title),
        sameAs: [site.media.channelUrl],
      },
      {
        "@type": "Person",
        "@id": ids.founder,
        name: site.founder.name,
        jobTitle: "Founder",
        worksFor: { "@id": ids.org },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Amity University, Noida" },
        sameAs: [site.github, site.portfolio],
      },
      { "@type": "WebSite", "@id": ids.website, url: `${site.url}/`, name: site.name, inLanguage: "en", publisher: { "@id": ids.org } },
    ],
  };
}

export type Crumb = { name: string; path: string };
export function breadcrumbLd(trail: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${site.url}${c.path === "/" ? "/" : c.path}` })),
  };
}

export function servicesLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "Service", name: s.title, description: s.what, url: `${site.url}/services#${s.id}`, provider: { "@id": ids.org } },
    })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
