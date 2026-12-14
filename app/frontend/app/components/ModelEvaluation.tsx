import { dashboardData, models, testSize } from "@/lib/data";
import { label, percent } from "@/lib/format";
import type { ModelResult, RocPoint } from "@/lib/types";

const metrics = [
  ["f1", "F1"], ["precision", "Precision"], ["recall", "Recall"],
  ["accuracy", "Accuracy"], ["rocAuc", "ROC-AUC"],
] as const;

function scoreCell(row: ModelResult, key: typeof metrics[number][0]) {
  const highest = row[key] === Math.max(...models.map(r => r[key]));
  return (
    <td key={row.model + key} className={highest ? "peak" : ""}>
      {key === "rocAuc" || key === "f1" ? row[key].toFixed(4) : percent(row[key])}
    </td>
  );
}

export function ModelComparisonChart() {
  const [[tn, fp], [fn, tp]] = models[0].matrix;
  const byAuc = [...models].sort((a, b) => b.rocAuc - a.rocAuc);
  return (
    <>
      <h2>Model comparison</h2>
      <p>Always predicting rejection would give {percent((tn + fp) / testSize)} accuracy
        while missing all {fn + tp} approvals. I ranked the models by F1 because
        it balances precision and recall for approvals.</p>
      <div className="scroll" tabIndex={0} role="region" aria-label="Model scores">
        <table className="scores">
          <caption className="sr-only">Test scores in descending F1 order. Bold indicates the highest value in each column.</caption>
          <thead><tr>
            <th scope="col">Model</th>
            {metrics.map(([key, name]) => <th key={key} scope="col">{name}</th>)}
            <th scope="col">Errors</th>
          </tr></thead>
          <tbody>
            {models.map(row => (
              <tr key={row.model}>
                <th scope="row">{row.model}</th>
                {metrics.map(([key]) => scoreCell(row, key))}
                <td>{row.matrix[0][1] + row.matrix[1][0]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <table className="mobile-scores">
          <caption className="sr-only">Test scores. Bold indicates the highest score in each row.</caption>
          <thead><tr><th scope="col">Metric</th>
            {models.map(row => <th key={row.model} scope="col">{row.model}</th>)}
          </tr></thead>
          <tbody>
            {metrics.map(([key, name]) => (
              <tr key={key}><th scope="row">{name}</th>{models.map(row => scoreCell(row, key))}</tr>
            ))}
            <tr><th scope="row">Errors</th>
              {models.map(row => <td key={row.model}>{row.matrix[0][1] + row.matrix[1][0]}</td>)}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="note">{models[0].model} led on F1 ({models[0].f1.toFixed(4)}).
        {" "}{byAuc[0].model} had the highest ROC-AUC ({byAuc[0].rocAuc.toFixed(4)}),
        a measure of how well a model ranks approvals above rejections.</p>
      <details>
        <summary>How to read the scores</summary>
        <p>Of {tp + fp} applications that {models[0].model} predicted as approved,
          {" "}{tp} were approved (precision). Of the {tp + fn} actual approvals,
          it found {tp} (recall). F1 is the harmonic mean of those two rates.</p>
        <p>Accuracy counts all correct predictions. ROC-AUC measures how often
          an approved application scores higher than a rejected one in a random pair,
          with half credit for ties.</p>
      </details>
    </>
  );
}

const lines = [
  { color: "var(--teal)", dash: "" },
  { color: "#a94a18", dash: "8 4" },
  { color: "var(--plum)", dash: "2 3" },
];
const ticks = [0, 0.25, 0.5, 0.75, 1];

export function RocCurveChart() {
  const curves: Record<string, RocPoint[]> = dashboardData.rocCurves;
  return (
    <figure>
      <h3>ROC curves</h3>
      <p>Each curve plots recall against the false positive rate as the decision threshold changes. The diagonal shows chance performance.</p>
      <svg className="roc" role="img" viewBox="0 0 414 282" aria-label="True positive rate against false positive rate. All three models outperform random ranking.">
        {ticks.map(v => (
          <g key={v}>
            <line x1={56} x2={396} y1={228 - v * 210} y2={228 - v * 210} stroke="var(--line)" />
            <line y1={18} y2={228} x1={56 + v * 340} x2={56 + v * 340} stroke="var(--line)" />
            <text x="45" y={232 - v * 210} textAnchor="end">{v}</text>
            <text x={56 + v * 340} y="249" textAnchor="middle">{v}</text>
          </g>
        ))}
        <path d="M56 228L396 18" stroke="var(--muted)" strokeDasharray="4 5"/>
        {models.map((m, i) => (
          <polyline key={m.model} points={curves[m.model].map(({ fpr, tpr }) =>
            `${56 + fpr * 340},${228 - tpr * 210}`).join(" ")}
            stroke={lines[i].color} strokeDasharray={lines[i].dash || undefined}
            strokeWidth="2.4" fill="none" strokeLinejoin="round"/>
        ))}
        <text x="226" y="275" textAnchor="middle">False positive rate</text>
        <text transform="translate(13 123) rotate(-90)" textAnchor="middle">True positive rate</text>
      </svg>
      <figcaption className="legend">
        {models.map((row, i) => <span key={row.model}>
          <svg width="23" height="8" aria-hidden="true">
            <path d="M0 4H23" stroke={lines[i].color} strokeWidth="3" strokeDasharray={lines[i].dash || undefined} />
          </svg>{row.model}
        </span>)}
      </figcaption>
    </figure>
  );
}

export function FeatureImportanceChart() {
  const { featureImportances, bestModel } = dashboardData;
  const items = [...featureImportances].sort((a, b) => b.importance - a.importance);
  return (
    <figure>
      <h3>What {bestModel} relied on</h3>
      <p>Average drop in test accuracy, in percentage points, after shuffling each feature ten times.</p>
      <div className="importance">
        {items.map(({ feature, importance }) => (
          <div className="bar-row" key={feature}>
            <span>{label(feature)}</span>
            <div className="track"><div style={{ width: percent(importance / items[0].importance) }}/></div>
            <b>{(importance * 100).toFixed(2)}</b>
          </div>
        ))}
      </div>
      <figcaption>Shuffling credit scores had the largest effect. This tells us which inputs the model used most, without establishing cause and effect.</figcaption>
    </figure>
  );
}
