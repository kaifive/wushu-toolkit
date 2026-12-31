"use client";

import { useId, useState } from "react";

/**
 * Filters for a table: shows only rows whose data-* attribute matches the
 * chosen value. It hides rows with a scoped style rule instead of
 * re-rendering, so the table never jumps or re-sorts.
 */
export function RowFilter({ filters, children }: { filters: { attr: string; label: string; /** "All categories" */ all: string; options: string[] }[]; children: React.ReactNode }) {
  const scope = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [values, setValues] = useState<Record<string, string>>({});
  const shown = filters.filter((f) => f.options.length > 1);
  const esc = (v: string) => v.replace(/["\\]/g, "\\$&");
  const css = Object.entries(values)
    .filter(([, v]) => v)
    .map(([attr, v]) => `[data-filter="${scope}"] tbody tr:not([data-${attr}="${esc(v)}"]){display:none}`)
    .join("");
  return (
    <div data-filter={scope}>
      {css && <style>{css}</style>}
      {shown.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-2">
          {shown.map((f) => (
            <select
              key={f.attr}
              aria-label={f.label}
              value={values[f.attr] ?? ""}
              onChange={(e) => setValues((v) => ({ ...v, [f.attr]: e.target.value }))}
              className="min-h-tap max-w-full rounded-card border border-line bg-surface px-3 text-base sm:text-sm"
            >
              <option value="">{f.all}</option>
              {f.options.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          ))}
        </div>
      )}
      {children}
    </div>
  );
}
