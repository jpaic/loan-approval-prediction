import { dashboardData, total } from "@/lib/data";
import { label, number, percent } from "@/lib/format";
import type { ApprovalGroup } from "@/lib/types";

function combined(rows: ApprovalGroup[]) {
  return rows.reduce((sum, row) => sum + row.approved, 0) / rows.reduce((sum, row) => sum + row.count, 0);
}

export function ApprovalRateBarChart() {
  const { scoreBands, approvalRateByCategory } = dashboardData;
  const below = scoreBands.filter(b => parseInt(b.category) < 600);
  const above = scoreBands.slice(below.length);
  const missing = total - scoreBands.reduce((sum, row) => sum + row.count, 0);
  return (
    <>
      <h2>Approval patterns</h2>
      <p>Among applications with recorded credit scores, {percent(combined(below))} below 600
        were approved, compared with {percent(combined(above))} at 600 or above.
        This sharp break is a feature of the synthetic dataset.</p>
      <div className="pair rates">
        <figure>
          <h3>Approval rate by credit score</h3>
          <RateRows groups={scoreBands} />
          <figcaption>{number(missing)} applications had no recorded credit score.</figcaption>
        </figure>
        <figure>
          {(["EmploymentType", "Gender", "Education", "City"] as const).map(key => (
            <div className="category" key={key}>
              <h3>{label(key)}</h3>
              <RateRows groups={approvalRateByCategory[key]} />
            </div>
          ))}
          <figcaption>Each rate uses applications with a recorded value for that field.</figcaption>
        </figure>
      </div>
    </>
  );
}

function RateRows({ groups }: { groups: ApprovalGroup[] }) {
  return (
    <div className="rate-list">
      <div className="bar-row labels"><span>Group</span><span>Approval rate</span><span>Approved / total</span></div>
      {groups.map(({ category, approved, count }) => (
        <div key={category} className="bar-row">
          <span>{category}</span>
          <div className="track"><div style={{ width: percent(approved / count) }} /></div>
          <b>{percent(approved / count)}</b>
          <span>{number(approved)} / {number(count)}</span>
        </div>
      ))}
    </div>
  );
}

export function BoxplotByClassChart() {
  return (
    <details>
      <summary>Distributions by decision</summary>
      <p>Lines cover the 5th to 95th percentiles. Boxes show the middle half of observations.
        The vertical mark and the number on the right show the median. Each variable has its own scale and excludes missing values.</p>
      <div className="boxes">
        {dashboardData.numericByClass.map(({ feature, groups }) => {
          const min = Math.min(...groups.map(g => g.min));
          const max = Math.max(...groups.map(g => g.max));
          const scale = (v: number) => percent((v - min) / (max - min));
          return (
            <figure key={feature}>
              <h3>{label(feature)}</h3>
              {groups.map(({ label, min, max, q1, q3, median }) => (
                <div className="box-row" key={label}>
                  <span>{label}</span>
                  <div className="plot" role="img"
                    aria-label={`5th percentile ${min}, first quartile ${q1}, median ${median}, third quartile ${q3}, 95th percentile ${max}`}
                    title={`P5 ${min} · Q1 ${q1} · Median ${median} · Q3 ${q3} · P95 ${max}`}>
                    <i style={{ left: scale(min), right: "calc(100% - " + scale(max) + ")" }}/>
                    <b style={{ left: scale(q1), right: "calc(100% - " + scale(q3) + ")" }}/>
                    <em style={{ left: scale(median) }}/>
                  </div>
                  <strong>{number(median)}</strong>
                </div>
              ))}
              <div className="box-scale"><span>{number(min)}</span><span>{number(max)}</span></div>
            </figure>
          );
        })}
      </div>
    </details>
  );
}

export function CorrelationHeatmap() {
  const { columns, values } = dashboardData.correlationMatrix;
  return (
    <details>
      <summary>Feature correlations</summary>
      <p>Pearson correlations use rows with both values present. Approval is coded as 1 and rejection as 0.
        Values range from −1 to +1, with zero indicating no linear association.</p>
      <div className="scroll" role="region" aria-label="Correlation matrix" tabIndex={0}>
        <table className="correlations">
          <thead><tr><th scope="col">Variable</th>{columns.map(c => <th key={c} scope="col">{label(c)}</th>)}</tr></thead>
          <tbody>{values.map((row, i) => (
            <tr key={columns[i]}>
              <th scope="row">{label(columns[i])}</th>
              {row.map((r, j) => (
                <td key={columns[j]} style={{ background: i === j ? "var(--line)" :
                  `rgba(${r >= 0 ? "0,122,110" : "218,83,20"},${Math.abs(r) * 0.6})` }}>
                  {r.toFixed(2)}
                </td>
              ))}
            </tr>
          ))}</tbody>
        </table>
      </div>
    </details>
  );
}
