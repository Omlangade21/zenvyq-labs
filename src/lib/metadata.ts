import type { Metadata } from "next";
import { site } from "@/config/site";

type PageMeta = Metadata & { title: string; description: string; alternates: { canonical: string } };

/**
 * Per-page Open Graph and Twitter tags. Without this every inner page inherits the homepage's og:url,
 * og:title and og:description from the root layout. og:url resolves against metadataBase (the www host).
 * Setting openGraph/twitter here replaces the layout's, which also drops the file-convention image, so the
 * root opengraph-image route is referenced explicitly (keep in step with src/app/opengraph-image.tsx).
 */
const image = { url: "/opengraph-image", width: 1200, height: 630, alt: "Zenvyq Labs: Build Better. Automate Smarter.", type: "image/png" };

export function withSocial(m: PageMeta): Metadata {
  const title = `${m.title} | ${site.name}`;
  return {
    ...m,
    openGraph: { type: "website", siteName: site.name, title, description: m.description, url: m.alternates.canonical, images: [image] },
    twitter: { card: "summary_large_image", title, description: m.description, images: [image] },
  };
}
