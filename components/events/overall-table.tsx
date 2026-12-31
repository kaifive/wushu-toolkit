import Link from "next/link";
import { AthleteLink } from "./athlete-link";
import { fmtScore } from "@/lib/rules/score";
import { Badge, TeamBadge } from "@/components/ui/badge";
import { RowFilter } from "@/components/ui/row-filter";
import { ScrollTable, stickyCol, td, th } from "@/components/ui/table";
import {
  type ScopeModel,
  type HighlightFor,
  highlightStyle,
} from "@/lib/events/views";

const fmt = fmtScore;

export function OverallTable({
  model,
  highlights,
  athletesHref,
  scorecardsHref,
}: {
  model: ScopeModel;
  highlights: HighlightFor;
  athletesHref?: string;
  scorecardsHref?: string;
}) {
  const opts = (xs: (string | undefined)[]) =>
    [...new Set(xs.filter((x): x is string => !!x))].sort();
  return (
    <RowFilter
      filters={[
        {
          attr: "discipline",
          label: "Category",
          options: opts(model.rows.map((r) => r.discipline)),
        },
        {
          attr: "club",
          label: "School",
          options: opts(model.rows.map((r) => r.club)),
        },
      ]}
    >
      <ScrollTable
        caption={`Overall standings, ${model.gender}, ${model.division.label}`}
      >
        <thead className="border-b border-line">
          <tr>
            <th className={`${th} ${stickyCol}`}>Athlete</th>
            {model.eventCodes.map((c) => (
              <th key={c} className={`${th} text-right`}>
                {c}
              </th>
            ))}
            <th className={`${th} text-right`}>Total</th>
            <th className={`${th} text-right`}>Avg</th>
          </tr>
        </thead>
        <tbody>
          {model.rows.map((r) => {
            const hl = highlights(r.athleteName);
            return (
              <tr
                key={`${r.athleteId}-${r.discipline}`}
                data-athlete={r.athleteName}
                data-club={r.club ?? ""}
                data-discipline={r.discipline}
                className="border-b border-line last:border-0"
              >
                <td
                  data-sort={r.athleteName}
                  className={`${td} ${stickyCol} max-w-[11rem]`}
                  style={highlightStyle(hl)}
                >
                  <div className="flex items-start gap-2">
                    <span className="w-6 shrink-0 text-right text-ink-muted">
                      {r.tied ? "=" : r.rank}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-semibold">
                        <AthleteLink name={r.athleteName} href={athletesHref} />
                      </p>
                      <p className="truncate text-xs text-ink-muted">
                        {r.discipline}
                        {r.club ? ` · ${r.club}` : ""}
                      </p>
                      {(r.team || (model.needsFullNandu && r.fullNandu)) && (
                        <div className="mt-1 flex flex-wrap gap-1">
                          {r.team && <TeamBadge team={r.team} />}
                          {model.needsFullNandu && r.fullNandu && <Badge tone="jade">Full Nandu</Badge>}
                        </div>
                      )}
                    </div>
                  </div>
                </td>
                {model.eventCodes.map((c) => (
                  <td
                    key={c}
                    className={`${td} text-right ${r.counted.includes(c) ? "font-semibold text-ink" : "text-ink-muted"}`}
                  >
                    {!(c in r.events) ? (
                      ""
                    ) : scorecardsHref && r.cards[c] ? (
                      <Link
                        href={`${scorecardsHref}?${new URLSearchParams({ gender: model.gender, athlete: r.athleteName, event: r.cards[c]! })}`}
                        className="inline-flex min-h-tap items-center justify-end underline decoration-dotted underline-offset-4 hover:text-primary"
                        title="Open scorecard"
                      >
                        {fmt(r.events[c])}
                      </Link>
                    ) : (
                      fmt(r.events[c])
                    )}
                  </td>
                ))}
                <td className={`${td} text-right font-semibold`}>
                  {r.score.toFixed(3)}
                </td>
                <td className={`${td} text-right text-ink-muted`}>
                  {r.average.toFixed(3)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </ScrollTable>
    </RowFilter>
  );
}
