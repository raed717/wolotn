/** Collapsible table view that accompanies every chart, for screen readers and exact values. */
export function DataTable({
  summary,
  columns,
  rows,
}: {
  summary: string;
  columns: string[];
  rows: (string | number)[][];
}) {
  return (
    <details className="group mt-4 text-sm">
      <summary className="label cursor-pointer select-none text-violet hover:underline">{summary}</summary>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-ink">
              {columns.map((c, i) => (
                <th key={c} scope="col" className={i === 0 ? "py-2 pr-4 font-medium" : "py-2 pl-4 text-right font-medium"}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri} className="border-b border-line">
                {r.map((cell, ci) =>
                  ci === 0 ? (
                    <th key={ci} scope="row" className="py-2 pr-4 font-normal">
                      {cell}
                    </th>
                  ) : (
                    <td key={ci} className="py-2 pl-4 text-right font-mono tabular-nums">
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
