import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { Breadcrumbs } from "./Breadcrumbs";
import { DraftMark } from "./DraftMark";
import type { Crumb } from "@/lib/structured-data";
import type { DraftKey } from "@/data/drafts";

/** Header used at the top of every inner page: breadcrumbs, eyebrow, the page's single h1 and an optional lead. */
export function PageHero({ eyebrow, title, children, crumbs, draft, aside }: {
  eyebrow: string; title: ReactNode; children?: ReactNode; crumbs?: Crumb[]; draft?: DraftKey; aside?: ReactNode;
}) {
  return (
    <section className="tint relative overflow-hidden pt-28 pb-14 md:pt-36 md:pb-20">
      <div className="gridlines absolute inset-0" aria-hidden="true" />
      <div className="wrap relative">
        {crumbs && <Breadcrumbs trail={crumbs} />}
        <div className={aside ? "grid gap-10 lg:grid-cols-[1.3fr_.7fr] lg:items-end" : ""}>
          <div>
            <p className="eyebrow">{eyebrow}</p>
            {draft && <DraftMark k={draft} className="mb-4" />}
            <h1 className="h1 max-w-4xl">{title}</h1>
            {children && <p className="lead mt-6">{children}</p>}
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}

/** Section heading. `split` puts the statement left and the supporting copy right; otherwise they stack. */
export function SectionHead({ eyebrow, title, children, id, split = true, draft, className = "" }: {
  eyebrow: string; title: ReactNode; children?: ReactNode; id?: string; split?: boolean; draft?: DraftKey; className?: string;
}) {
  return (
    <Reveal className={`mb-12 md:mb-16 ${split ? "grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16" : "max-w-3xl"} ${className}`}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        {draft && <DraftMark k={draft} className="mb-4" />}
        <h2 id={id} className="h2">{title}</h2>
      </div>
      {children && <p className={`lead ${split ? "" : "mt-6"}`}>{children}</p>}
    </Reveal>
  );
}
