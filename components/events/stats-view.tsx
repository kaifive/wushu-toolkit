import Link from "next/link";
import { ExportButtons } from "@/components/export/export-buttons";
import { Card, StatTile } from "@/components/ui/card";
import { ScrollTable, stickyCol, td, th } from "@/components/ui/table";
import type { EventData } from "@/lib/domain/types";
import { breakdowns, genderTag, scorecardStats, type Breakdown } from "@/lib/events/views";
import {
  deductionGroupFor,
  findDeduction,
} from "@/lib/rules/iwuf-2024/deductions";
import { fmtScore as f } from "@/lib/rules/score";

/** Top deductions and average panel scores per event, from the scorecards. */
export function StatsView({ data }: { data: EventData }) {
  const { deductions, byEvent } = scorecardStats(data);
  const breakdown = breakdowns(data);
  if (!byEvent.length)
    return <p className="text-sm text-ink-muted">No scores yet.</p>;
  const top = deductions.slice(0, 10);
  const panels = byEvent.some((e) => e.a != null || e.b != null || e.c != null);
  const scored = data.scores.filter((s) => s.finalScore != null);
  const athletes = new Set(scored.map((s) => s.athleteId)).size;
  const avg = (g?: string) => {
    const xs = scored
      .filter((s) => !g || s.gender === g)
      .map((s) => s.finalScore!);
    return xs.length
      ? (xs.reduce((t, x) => t + x, 0) / xs.length).toFixed(3)
      : "—";
  };
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatTile value={athletes} label="athletes scored" />
        <StatTile value={scored.length} label="routines" />
        <StatTile value={avg("male")} label="men's average" />
        <StatTile value={avg("female")} label="women's average" />
      </div>
      {panels && (
        <Card title="Top 10 Deductions" bodyClassName="">
          {top.length ? (
            <ol className="divide-y divide-line">
              {top.map((d, i) => {
                const info = findDeduction(d.code, d.eventCode);
                const group = deductionGroupFor(d.eventCode).id;
                return (
                  <li key={`${group}-${d.code}`}>
                    <Link
                      href={`/tools/deductions?group=${group}&code=${encodeURIComponent(d.code)}`}
                      className="flex min-h-tap items-center gap-3 px-4 py-2 hover:bg-surface-2"
                    >
                      <span className="w-5 shrink-0 text-right text-sm text-ink-muted tabular-nums">
                        {i + 1}
                      </span>
                      <span className="w-12 shrink-0 font-mono font-semibold text-seal">
                        {d.code}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-sm">
                        {info?.english ?? ""}
                      </span>
                      <span className="shrink-0 font-semibold tabular-nums">
                        {d.count}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          ) : (
            <p className="px-4 py-3 text-sm text-ink-muted">
              No deductions recorded.
            </p>
          )}
        </Card>
      )}
      <section>
        <h2 className="mb-3 font-display text-lg font-bold">
          Average Scores by Event
        </h2>
        <ScrollTable caption="Average scores by event">
          <thead className="border-b border-line">
            <tr>
              <th className={`${th} ${stickyCol}`}>Event</th>
              {panels && (
                <>
                  <th className={`${th} text-right`}>A</th>
                  <th className={`${th} text-right`}>B</th>
                  <th className={`${th} text-right`}>C</th>
                </>
              )}
              <th className={`${th} text-right`}>Final</th>
            </tr>
          </thead>
          <tbody>
            {byEvent.map((e) => (
              <tr
                key={`${e.raw}-${e.gender ?? ""}`}
                className="border-b border-line last:border-0"
              >
                <td className={`${td} ${stickyCol}`}>
                  <p className="font-semibold">
                    {e.raw}
                    {/* Some sources (PWC, 2024) leave the gender out of the event name. */}
                    {genderTag(e.raw, e.gender)}
                  </p>
                  <p className="text-xs text-ink-muted">
                    {e.routines} routines
                  </p>
                </td>
                {panels && (
                  <>
                    <td className={`${td} text-right tabular-nums`}>
                      {f(e.a)}
                    </td>
                    <td className={`${td} text-right tabular-nums`}>
                      {f(e.b)}
                    </td>
                    <td className={`${td} text-right tabular-nums`}>
                      {f(e.c)}
                    </td>
                  </>
                )}
                <td className={`${td} text-right font-semibold tabular-nums`}>
                  {f(e.final)}
                </td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
      </section>
      {[
        ["By Event Type", breakdown.byType, "Type"],
        ["By School", breakdown.bySchool, "School"],
      ].map(([title, rows, col]) =>
        (rows as Breakdown[]).length ? (
          <section key={title as string}>
            <h2 className="mb-3 font-display text-lg font-bold">{title as string}</h2>
            <ScrollTable caption={title as string}>
              <thead className="border-b border-line">
                <tr>
                  <th className={`${th} ${stickyCol}`}>{col as string}</th>
                  <th className={`${th} text-right`}>Athletes</th>
                  <th className={`${th} text-right`}>Routines</th>
                  <th className={`${th} text-right`}>Avg</th>
                </tr>
              </thead>
              <tbody>
                {(rows as Breakdown[]).map((b) => (
                  <tr key={b.label} className="border-b border-line last:border-0">
                    <td className={`${td} ${stickyCol} font-semibold`}>{b.label}</td>
                    <td className={`${td} text-right tabular-nums`}>{b.athletes}</td>
                    <td className={`${td} text-right tabular-nums`}>{b.routines}</td>
                    <td className={`${td} text-right font-semibold tabular-nums`}>{f(b.average)}</td>
                  </tr>
                ))}
              </tbody>
            </ScrollTable>
          </section>
        ) : null,
      )}
      <ExportButtons target={{ kind: "stats" }} />
    </div>
  );
}
