import { CheckCircle2 } from "lucide-react";
import type { ReportTable } from "@/lib/testReports";

/** "17.8 PASS" → 17.8 with a green mark */
function Cell({ v }: { v: string }) {
  if (!v.endsWith(" PASS")) return <>{v || "–"}</>;
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1">
      <span className="font-semibold text-ink">{v.replace(" PASS", "")}</span>
      <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f7ee] px-2 py-0.5 text-[0.7rem] font-bold tracking-wide text-[#137a44]">
        <CheckCircle2 className="size-3" /> PASS
      </span>
    </span>
  );
}

/** Results table, same look as the Specifications card on the product page. On phones the test method sits under the property name. */
export function ResultsTable({ t, caption }: { t: ReportTable; caption?: string }) {
  const method = t.head[t.head.length - 1] === "Test method" ? t.head.length - 1 : -1;
  const many = t.head.length > 4;
  const x = many ? "px-1.5 sm:px-3" : "px-2 sm:px-3";
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-30px_rgba(25,28,104,0.55)] ring-1 ring-black/5">
      <div className="bg-gradient-to-r from-navy-deep to-navy px-5 py-5 text-white sm:px-7">
        <h3 className="font-display text-lg font-semibold">{t.title}</h3>
        {caption && <div className="mt-0.5 text-sm text-white/70">{caption}</div>}
      </div>
      <div className="overflow-x-auto">
        <table className={`w-full text-left sm:text-[0.95rem] ${many ? "text-[0.8rem]" : "text-[0.9rem]"}`}>
          <thead>
            <tr className="border-b border-line bg-surface text-[0.68rem] font-semibold uppercase tracking-[0.02em] text-muted sm:text-xs sm:tracking-[0.08em]">
              {t.head.map((h, i) => (
                <th key={h} scope="col" className={`${x} py-3 font-semibold first:pl-5 last:pr-4 sm:first:pl-7 sm:last:pr-7 ${i === 0 ? "w-[38%]" : ""} ${i === method ? "hidden sm:table-cell" : ""}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {t.rows.map((r) => (
              <tr key={r[0]} className="transition-colors duration-200 hover:bg-surface/70">
                {r.map((v, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="py-3.5 pl-5 pr-3 align-top font-medium text-muted sm:pl-7">
                      {v}
                      {method > 0 && r[method] && <span className="mt-0.5 block text-xs font-normal text-muted/80 sm:hidden">{r[method]}</span>}
                    </th>
                  ) : (
                    <td key={i} className={`${x} py-3.5 align-top last:pr-4 sm:last:pr-7 ${i === method ? "hidden text-muted sm:table-cell" : i === 1 || many ? "font-semibold text-ink" : "text-muted"}`}>
                      <Cell v={v} />
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
