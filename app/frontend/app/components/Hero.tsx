import { dashboardData, testSize, total } from "@/lib/data";
import { number } from "@/lib/format";

export default function Hero() {
  const { agreement, onlyXgbCorrectOnRejections } = dashboardData.treeComparison;
  return (
    <>
      <header>
        <div className="wrap masthead">
          <a className="author" href="#overview">
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              {Array.from({ length: 9 }, (_, i) => (
                <rect key={i} x={(i % 3) * 8} y={Math.floor(i / 3) * 8}
                  width="6.5" height="6.5" rx="1" fill={i === 2 ? "var(--orange)" : "var(--teal)"} />
              ))}
            </svg>
            Jovan Paić
          </a>
          <nav aria-label="Sections">
            <a href="#overview">Overview</a>
            <a href="#model">Models</a>
            <a href="#data">Data</a>
            <a href="#method">Method</a>
          </nav>
          <a className="source" href={dashboardData.meta.repository}>GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </header>
      <div className="wrap intro">
        <h1>Loan approval prediction</h1>
        <p>XGBoost and Random Forest agreed on {number(agreement)} of {number(testSize)} test applications.
          {agreement === testSize - 1 && onlyXgbCorrectOnRejections === 1 &&
            " On the one case where they differed, XGBoost correctly predicted a rejection."}</p>
        <div className="sample">
          <span>{number(total)} synthetic applications</span>
          <span>{number(total - testSize)} training</span>
          <span>{number(testSize)} test</span>
        </div>
      </div>
    </>
  );
}
