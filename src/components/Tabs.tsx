"use client";
import { useRef, useState, type ReactNode } from "react";

/**
 * WAI-ARIA tabs (automatic activation). Panels are rendered on the server and passed as children, so all content
 * is in the HTML; this component only switches which panel is shown. Arrow keys, Home and End move between tabs.
 */
export function Tabs({ label, idBase, tabs, children }: {
  label: string; idBase: string; tabs: { title: string; meta?: ReactNode }[]; children: ReactNode[];
}) {
  const [cur, setCur] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (n: number) => { const k = (n + tabs.length) % tabs.length; setCur(k); refs.current[k]?.focus(); };
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
      <div role="tablist" aria-label={label} aria-orientation="vertical" className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-1 lg:col-span-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
        {tabs.map((t, n) => {
          const on = n === cur;
          return (
            <button key={t.title} ref={(el) => { refs.current[n] = el; }} type="button" role="tab" id={`${idBase}-tab-${n}`} aria-selected={on} aria-controls={`${idBase}-panel-${n}`} tabIndex={on ? 0 : -1}
              onClick={() => setCur(n)}
              onKeyDown={(e) => {
                const k = e.key;
                if (k === "ArrowDown" || k === "ArrowRight") { e.preventDefault(); go(n + 1); }
                else if (k === "ArrowUp" || k === "ArrowLeft") { e.preventDefault(); go(n - 1); }
                else if (k === "Home") { e.preventDefault(); go(0); }
                else if (k === "End") { e.preventDefault(); go(tabs.length - 1); }
              }}
              className={`min-w-[15rem] shrink-0 rounded-card border p-5 text-left transition-colors duration-base lg:min-w-0 ${on ? "border-accent bg-card" : "border-line hover:border-muted"}`}>
              <span className={`block text-lg font-semibold tracking-[-0.01em] ${on ? "text-head" : "text-fg"}`}>{t.title}</span>
              {t.meta && <span className="mt-2 block">{t.meta}</span>}
            </button>
          );
        })}
      </div>
      {children.map((c, n) => (
        <div key={n} role="tabpanel" id={`${idBase}-panel-${n}`} aria-labelledby={`${idBase}-tab-${n}`} hidden={n !== cur} tabIndex={0} className="lg:col-span-8">{c}</div>
      ))}
    </div>
  );
}
