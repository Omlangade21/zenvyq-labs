"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Mail, MessageCircle, Send } from "lucide-react";
import { site } from "@/config/site";

/** Final enquiry call to action, shown above the footer on every page except /contact. */
export function EnquiryCta() {
  if (usePathname() === "/contact") return null;
  const options = [
    { Icon: Send, k: "Send an enquiry", v: "Tell us about your project", href: "/contact", internal: true },
    { Icon: Mail, k: "Email", v: site.email, href: `mailto:${site.email}`, internal: false },
    { Icon: MessageCircle, k: "WhatsApp", v: site.whatsappDisplay, href: site.whatsappUrl, internal: false },
  ];
  return (
    <section className="ink relative overflow-hidden border-t border-line py-20 md:py-28" aria-labelledby="cta-h">
      <div className="tint absolute inset-0" aria-hidden="true" />
      <div className="wrap relative">
        <p className="eyebrow">Start a project</p>
        <h2 id="cta-h" className="display max-w-4xl !text-[clamp(2.4rem,5.5vw,4.5rem)]">Have a project in <span className="em">mind?</span></h2>
        <p className="lead mt-6">Tell us what you’re trying to improve. We’ll reply with honest next steps, even if that means building less.</p>
        <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {options.map(({ Icon, k, v, href, internal }) => {
            const cls = "group flex h-full items-center gap-4 rounded-card border border-line bg-card/60 p-5 transition-colors duration-base hover:border-accent";
            const body = (<>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line text-accent"><Icon className="h-5 w-5" aria-hidden="true" /></span>
              <span className="min-w-0 flex-1"><span className="block text-sm text-muted">{k}</span><span className="block font-semibold text-head [overflow-wrap:anywhere] group-hover:text-accent">{v}</span></span>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-accent motion-reduce:transition-none" aria-hidden="true" />
            </>);
            return <li key={k}>{internal ? <Link href={href} className={cls}>{body}</Link>
              : <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{body}</a>}</li>;
          })}
        </ul>
      </div>
    </section>
  );
}
