import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { breadcrumbLd, type Crumb } from "@/lib/structured-data";

/** Visible breadcrumb trail plus matching BreadcrumbList JSON-LD. `trail` excludes Home, which is always prepended. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const all: Crumb[] = [{ name: "Home", path: "/" }, ...trail];
  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.path} className="flex items-center gap-1.5">
                {last ? <span aria-current="page" className="font-medium text-head">{c.name}</span>
                  : <Link href={c.path} className="inline-flex min-h-[2.75rem] items-center rounded-sm transition-colors hover:text-head">{c.name}</Link>}
                {!last && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbLd(all)} />
    </>
  );
}
