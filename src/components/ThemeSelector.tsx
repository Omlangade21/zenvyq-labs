"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

/**
 * Phase 2 is light-first: every visitor starts on the light theme regardless of OS setting.
 * Dark is an optional, remembered manual preference. Dark feature sections (.ink) appear in both modes.
 * Storage key and values are unchanged from v3, so an existing saved "dark" choice is respected.
 */
type Mode = "light" | "dark";
const KEY = "zl-theme";
const options: { mode: Mode; label: string; Icon: typeof Sun }[] = [
  { mode: "light", label: "Light theme", Icon: Sun },
  { mode: "dark", label: "Dark theme", Icon: Moon },
];
export function ThemeSelector() {
  const [mode, setMode] = useState<Mode>("light");
  useEffect(() => {
    if (document.documentElement.dataset.theme === "dark") setMode("dark");
  }, []);
  function choose(next: Mode) {
    setMode(next);
    const root = document.documentElement;
    if (next === "dark") root.dataset.theme = "dark";
    else delete root.dataset.theme;
    try {
      if (next === "dark") localStorage.setItem(KEY, "dark");
      else localStorage.removeItem(KEY);
    } catch { /* storage unavailable: the choice applies for this page view only */ }
  }
  return (
    <div role="group" aria-label="Colour theme" className="inline-flex rounded-ui border border-line p-0.5">
      {options.map(({ mode: m, label, Icon }) => (
        <button key={m} type="button" aria-label={label} aria-pressed={mode === m} title={label} onClick={() => choose(m)}
          className={`grid h-11 w-11 place-items-center max-[359px]:w-9 lg:h-9 lg:w-9 rounded-[7px] transition-colors ${mode === m ? "bg-sel text-head" : "text-muted hover:text-head"}`}>
          <Icon className="h-4 w-4" aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
