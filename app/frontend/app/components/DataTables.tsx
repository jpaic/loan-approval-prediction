import { dashboardData } from "@/lib/data";
import { label, number } from "@/lib/format";

export function DataPreviewTable() {
  const rows = dashboardData.dataPreview;
  const columns = Object.keys(rows[0]) as (keyof typeof rows[number])[];
  return (
    <details>
      <summary>Sample applications</summary>
      <p>First {rows.length} rows after cleaning. A dash indicates a missing value.</p>
      <div className="scroll" tabIndex={0} role="region" aria-label="Sample applications">
        <table className="sample-table">
          <thead><tr>{columns.map(c => <th scope="col" key={c}>{label(c)}</th>)}</tr></thead>
          <tbody>{rows.map((row, i) => (
            <tr key={i}>
              {columns.map(c => {
                const value = row[c];
                return <td key={c}>
                  {value == null ? "—" : c === "LoanApproved" ? (value === 1 ? "Approved" : "Rejected")
                    : typeof value === "number" ? number(value) : value}
                </td>;
              })}
            </tr>
          ))}</tbody>
        </table>
      </div>
    </details>
  );
}
