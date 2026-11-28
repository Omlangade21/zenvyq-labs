import Link from "next/link";
import { Github, Globe, Youtube } from "lucide-react";
import { site } from "@/config/site";
import { services } from "@/data/content";
import { Logo } from "./Logo";

const head = "text-sm font-semibold text-head";
const link = "inline-flex min-h-[2.75rem] items-center text-[0.95rem] text-muted transition-colors hover:text-head";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Footer. A company LinkedIn link is added only once a verified URL is supplied (brief, Part 15). */
export function Footer() {
  return (
    <footer className="ink border-t border-line pb-10 pt-16">
      <div className="wrap grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.4fr_1.3fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-[0.95rem] text-muted">{site.description}</p>
          <p className="mt-5 text-sm font-semibold text-head">{site.tagline}</p>
        </div>
        <nav aria-label="Footer"><h2 className={head}>Company</h2>
          <ul className="mt-4 space-y-1">{[{ href: "/", label: "Home" }, ...site.nav].map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}</ul>
        </nav>
        <div><h2 className={head}>Services</h2>
          <ul className="mt-4 space-y-1">{services.map((s) => <li key={s.id}><Link href={`/services#${s.id}`} className={link}>{s.title}</Link></li>)}</ul>
        </div>
        <div><h2 className={head}>Contact</h2>
          <ul className="mt-4 space-y-1">
            <li><a href={`mailto:${site.email}`} className={link}>{site.email}</a></li>
            <li><a href={site.whatsappUrl} {...ext} className={link}>WhatsApp {site.whatsappDisplay}</a></li>
            <li><a href={site.url} className={link}>www.zenvyqlabs.com</a></li>
          </ul>
          <h2 className={`${head} mt-8`}>Elsewhere</h2>
          <ul className="mt-4 space-y-1">
            <li><a href={site.media.channelUrl} {...ext} className={`${link} gap-2`}><Youtube className="h-4 w-4" aria-hidden="true" />{site.media.name} on YouTube</a></li>
            <li><a href={site.github} {...ext} className={`${link} gap-2`}><Github className="h-4 w-4" aria-hidden="true" />GitHub (founder)</a></li>
            <li><a href={site.portfolio} {...ext} className={`${link} gap-2`}><Globe className="h-4 w-4" aria-hidden="true" />Founder portfolio</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap mt-14 flex flex-col gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Zenvyq Labs. All rights reserved.</p>
        <Link href="/privacy" className="inline-flex min-h-[2.75rem] items-center hover:text-head">Privacy policy</Link>
      </div>
    </footer>
  );
}
