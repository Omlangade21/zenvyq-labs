import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fraunces, hankenGrotesk } from "./fonts";
import { site } from "@/config/site";
import { brand } from "@/design/tokens";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EnquiryCta } from "@/components/EnquiryCta";
import { JsonLd } from "@/components/JsonLd";
import { siteDescription, siteGraph } from "@/lib/structured-data";

const title = "Zenvyq Labs | Websites, AI Solutions, Automation & Custom Software";
const description = siteDescription;
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Zenvyq Labs" },
  description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { type: "website", siteName: site.name, title, description, url: "/" },
  twitter: { card: "summary_large_image", title, description },
};
// Light-first: the browser chrome matches Soft White for every visitor (dark is an opt-in preference).
export const viewport: Viewport = {
  themeColor: brand.white,
  colorScheme: "light",
};
// Runs before first paint so a saved dark preference never flashes light. No saved choice = light.
const themeInit = `try{if(localStorage.getItem("zl-theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${hankenGrotesk.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInit }} /></head>
      <body>
        <a href="#main" className="fixed left-4 top-[-60px] z-[100] rounded-ui bg-btn px-4 py-3 text-sm font-semibold text-btn-fg transition-[top] focus:top-4">Skip to content</a>
        <JsonLd data={siteGraph()} />
        <Navbar />
        <main id="main" tabIndex={-1}>{children}</main>
        <EnquiryCta />
        <Footer />
      </body>
    </html>
  );
}
