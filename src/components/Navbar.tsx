"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/config/site";
import { Logo } from "./Logo";
import { ThemeSelector } from "./ThemeSelector";

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock page scroll, move focus into the menu, keep Tab inside the header, Escape closes and restores focus.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggleRef.current?.focus(); return; }
      if (e.key !== "Tab" || !headerRef.current) return;
      const items = Array.from(headerRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    // Close if the viewport grows past the mobile breakpoint while open.
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => { window.removeEventListener("keydown", onKey); mq.removeEventListener("change", onMq); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header ref={headerRef} className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors duration-base ${scrolled || open ? "border-line bg-[var(--header-bg)]" : "border-transparent bg-transparent"}`}>
      <div className="wrap flex h-[4.25rem] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {site.nav.map((l) => {
            const on = isActive(pathname, l.href);
            return <Link key={l.href} href={l.href} aria-current={on ? "page" : undefined} className={`py-2 text-[0.95rem] font-medium transition-colors hover:text-head ${on ? "text-head" : "text-muted"}`}>{l.label}</Link>;
          })}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeSelector />
          <Link href="/contact" className="btn-primary btn-sm hidden lg:inline-flex">Start a project</Link>
          <button ref={toggleRef} type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu"
            className="grid h-11 w-11 place-items-center rounded-ui border border-line text-head lg:hidden" onClick={() => setOpen((o) => !o)}>
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && (
        <nav ref={menuRef} id="mobile-menu" aria-label="Mobile" className="wrap flex h-[calc(100dvh-4.25rem)] flex-col overflow-y-auto bg-bg pb-10 lg:hidden">
          <ul className="mt-2">
            {[{ href: "/", label: "Home" }, ...site.nav].map((l) => (
              <li key={l.href} className="border-b border-line">
                <Link href={l.href} aria-current={isActive(pathname, l.href) ? "page" : undefined} onClick={() => setOpen(false)} className="block py-4 text-2xl font-semibold tracking-tight text-head">{l.label}</Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary mt-8">Start a project</Link>
          <a href={`mailto:${site.email}`} className="mt-5 text-center text-base font-medium text-muted hover:text-head">{site.email}</a>
        </nav>
      )}
    </header>
  );
}
