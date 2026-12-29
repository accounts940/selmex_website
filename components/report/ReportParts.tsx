import { Fragment } from "react";
import { CheckCircle2 } from "lucide-react";
import type { ReportTable } from "@/lib/testReports";

/** "17.8 PASS" → 17.8 with a green mark; "BEST" = the better value between the tapes in the table */
function Cell({ v }: { v: string }) {
  if (!/ (PASS|BEST)$/.test(v)) return <>{v || "–"}</>;
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1">
      <span className="font-semibold text-ink">{v.slice(0, -5)}</span>
      <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f7ee] px-2 py-0.5 text-[0.7rem] font-bold tracking-wide text-[#137a44]">
        <CheckCircle2 className="size-3" /> {v.slice(-4)}
      </span>
    </span>
  );
}

/** Results table, same look as the Specifications card on the product page. On phones the test method sits under the property name. */
export function ResultsTable({ t, caption }: { t: ReportTable; caption?: string }) {
  const method = t.head[t.head.length - 1] === "Test method" ? t.head.length - 1 : -1;
  const many = t.head.length > 4 || !!t.compare;
  const x = many ? "px-1.5 sm:px-3" : "px-2 sm:px-3";
  // side by side tables on phones: the property name gets its own line, the tapes share the full width below it
  const fit = t.compare ? "max-sm:table-fixed" : "";
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-30px_rgba(25,28,104,0.55)] ring-1 ring-black/5">
      <div className="bg-gradient-to-r from-navy-deep to-navy px-5 py-5 text-white sm:px-7">
        <h3 className="font-display text-lg font-semibold">{t.title}</h3>
        {caption && <div className="mt-0.5 text-sm text-white/70">{caption}</div>}
      </div>
      <div className="overflow-x-auto">
        <table className={`w-full text-left sm:text-[0.95rem] ${many ? "text-[0.8rem]" : "text-[0.9rem]"} ${fit}`}>
          <thead>
            <tr className="border-b border-line bg-surface text-[0.68rem] font-semibold uppercase tracking-[0.02em] text-muted sm:text-xs sm:tracking-[0.08em]">
              {t.head.map((h, i) => (
                <th key={h} scope="col" className={`${x} py-3 font-semibold ${t.compare ? (i === 0 ? "max-sm:hidden" : i === 1 ? "max-sm:pl-5" : "") + " align-bottom last:pr-4" : "first:pl-5 last:pr-4"} sm:first:pl-7 sm:last:pr-7 ${i === 0 ? (t.compare ? "w-[28%]" : "w-[38%]") : ""} ${i === method ? "hidden sm:table-cell" : ""}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {t.rows.map((r) => (
              <Fragment key={r[0]}>
              {t.compare && (
                <tr className="border-b-0! sm:hidden">
                  <th scope="colgroup" colSpan={t.head.length - 1} className="px-5 pb-0.5 pt-3 text-[0.78rem] font-medium text-muted">{r[0]}</th>
                </tr>
              )}
              <tr className="transition-colors duration-200 hover:bg-surface/70">
                {r.map((v, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className={`py-3.5 align-top font-medium text-muted sm:pl-7 sm:pr-3 ${t.compare ? "max-sm:hidden" : "pl-5 pr-3"}`}>
                      {v}
                      {method > 0 && r[method] && <span className="mt-0.5 block text-xs font-normal text-muted/80 sm:hidden">{r[method]}</span>}
                    </th>
                  ) : (
                    <td key={i} className={`${x} ${t.compare ? `pb-3 pt-0 sm:py-3.5 ${i === 1 ? "max-sm:pl-5" : ""}` : "py-3.5"} align-top last:pr-4 sm:last:pr-7 ${i === method ? "hidden text-muted sm:table-cell" : i === 1 || many ? "font-semibold text-ink" : "text-muted"}`}>
                      <Cell v={v} />
                    </td>
                  ),
                )}
              </tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
