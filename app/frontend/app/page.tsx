import Hero from "./components/Hero";
import OverviewMetrics from "./components/OverviewMetrics";
import { DataPreviewTable } from "./components/DataTables";
import { ApprovalRateBarChart, BoxplotByClassChart, CorrelationHeatmap } from "./components/Charts";
import { FeatureImportanceChart, ModelComparisonChart, RocCurveChart } from "./components/ModelEvaluation";
import { dashboardData, models, testSize, total } from "@/lib/data";
import { number, percent } from "@/lib/format";

export default function Home() {
  const { classBalance, missingValues, negativeValues, experienceOverAge, meta } = dashboardData;
  const [rejected, approved] = classBalance;
  return (
    <div id="overview">
      <Hero />
      <main className="wrap">
        <OverviewMetrics models={models} />
        <section id="model">
          <ModelComparisonChart />
          <div className="pair diagnostics">
            <RocCurveChart />
            <FeatureImportanceChart />
          </div>
        </section>
        <section id="data">
          <ApprovalRateBarChart />
          <BoxplotByClassChart />
          <CorrelationHeatmap />
          <DataPreviewTable />
        </section>
        <section id="method">
          <h2>Method and limits</h2>
          <dl>
            <dt>Dataset</dt>
            <dd>The Loan Risk Prediction Dataset contains {number(total)} synthetic applications.
              Of these, {number(approved.count)} were approved ({percent(approved.pct)}) and {number(rejected.count)} rejected.
              The target is the approval decision. The data contains no repayment history.</dd>
            <dt>Preparation</dt>
            <dd>I treated {negativeValues} negative income or loan amounts as missing.
              That left {missingValues} missing values. The pipeline filled gaps with training medians
              for numbers and the most frequent training value for each categorical feature, then scaled numbers and
              one-hot encoded categories.</dd>
            <dt>Evaluation</dt>
            <dd>I used the same stratified split for all three models (seed 42), with {number(total - testSize)} training
              and {number(testSize)} test cases. I used the test scores to rank the models.
              A separate evaluation would be needed to confirm the small F1 difference.</dd>
            <dt>Limitations</dt>
            <dd>In {number(experienceOverAge)} records, years of experience exceed the applicant’s age.
              These rows remain in the analysis. Results describe this simulation and cannot establish
              how a lender would decide or whether a loan would be repaid.</dd>
          </dl>
        </section>
      </main>
      <footer className="wrap">
        <a href={meta.repository}>Project source ↗</a>
        <a download href="/dashboard-data.json">Download chart data (JSON)</a>
        <a href="#overview">Back to top ↑</a>
      </footer>
    </div>
  );
}
