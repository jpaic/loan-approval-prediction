import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Loan approval prediction · Jovan Paić",
  description: "Three classifiers compared on 5,000 synthetic loan applications. Explore predictions, errors, and patterns in the data.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
