const formatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
export const number = formatter.format;
export const percent = (value: number) => (value * 100).toFixed(1) + "%";

const labels: Record<string, string> = {
  LoanAmount: "Loan amount",
  CreditScore: "Credit score",
  YearsExperience: "Experience (years)",
  EmploymentType: "Employment",
  LoanApproved: "Decision",
};
export const label = (key: string) => labels[key] ?? key;
