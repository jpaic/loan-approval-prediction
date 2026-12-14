"use client";

import { useState } from "react";
import type { ModelResult } from "@/lib/types";
import { number, percent } from "@/lib/format";

export default function OverviewMetrics({ models }: { models: ModelResult[] }) {
  const [active, setActive] = useState(0);
  const [highlight, setHighlight] = useState<number | null>(null);
  const model = models[active];
  const [[tn, fp], [fn, tp]] = model.matrix;
  const count = tn + fp + fn + tp;
  const outcomes = [
    { label: "Correct rejections", count: tn, color: "var(--slate)", detail: "Rejected applications the model classified as rejected." },
    { label: "Correct approvals", count: tp, color: "var(--teal)", detail: "Approved applications the model classified as approved." },
    { label: "Missed approvals", count: fn, color: "var(--orange)", detail: "Approved applications the model classified as rejected." },
    { label: "False approvals", count: fp, color: "var(--plum)", detail: "Rejected applications the model classified as approved." },
  ];
  // Pack identical squares into one path per outcome, without 1,000 DOM nodes.
  let offset = 0;
  const paths = outcomes.map(({ count }) => Array.from({ length: count }, () => {
    const i = offset++;
    return "M" + (i % 50) * 10 + " " + Math.floor(i / 50) * 10 + "h8v8h-8Z";
  }).join(""));

  return (
    <section className="predictions" aria-labelledby="predictions">
      <div className="figure-head">
        <h2 id="predictions">Test predictions</h2>
        <div className="switch" role="group" aria-label="Classifier">
          {models.map(({ model }, i) => (
            <button key={model} aria-pressed={active === i} onClick={() => { setActive(i); setHighlight(null); }}>
              {model}
            </button>
          ))}
        </div>
      </div>
      <div className="prediction-body">
        <figure>
          <svg className="waffle" viewBox={`0 0 498 ${Math.ceil(count / 50) * 10 - 2}`}
            role="img" aria-label={`${model.model} predictions. ${outcomes.map(o => o.count + " " + o.label).join(", ")}`}>
            {paths.map((d, i) => <path key={i} d={d} fill={outcomes[i].color}
              opacity={highlight === null || highlight === i ? 1 : 0.16} />)}
          </svg>
          <figcaption aria-live="polite">
            {highlight === null ? "Each square represents one test application, grouped by outcome." : outcomes[highlight].detail}
          </figcaption>
        </figure>
        <div className="tally">
          <div className="accuracy" aria-live="polite" aria-atomic="true">
            <span className="sr-only">{model.model}</span>
            <strong>{percent(model.accuracy)}</strong> accuracy
          </div>
          <div role="group" aria-label="Highlight an outcome">
            {outcomes.map((item, i) => (
              <button className="outcome" key={item.label} aria-pressed={highlight === i}
                onClick={() => setHighlight(highlight === i ? null : i)}>
                <span style={{ background: item.color }} />
                {item.label} <b>{number(item.count)}</b>
              </button>
            ))}
          </div>
          {highlight !== null && <button className="reset" onClick={() => setHighlight(null)}>Show all outcomes</button>}
        </div>
      </div>
      <details>
        <summary>Confusion matrix for {model.model}</summary>
        <table className="matrix">
          <thead><tr>
            <th scope="col">Actual decision</th>
            <th scope="col">Predicted rejection</th>
            <th scope="col">Predicted approval</th>
          </tr></thead>
          <tbody>
            <tr><th scope="row">Rejected</th><td className="peak">{tn}</td><td>{fp}</td></tr>
            <tr><th scope="row">Approved</th><td>{fn}</td><td className="peak">{tp}</td></tr>
          </tbody>
        </table>
      </details>
    </section>
  );
}
