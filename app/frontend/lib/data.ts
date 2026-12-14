import raw from "@/public/dashboard-data.json";

// The static import keeps the dashboard usable without a Python service.
export const dashboardData = raw;
export const models = [...raw.modelComparison].sort((a, b) => b.f1 - a.f1);
export const testSize = models[0].matrix.flat().reduce((a, b) => a + b);
export const total = raw.classBalance.reduce((sum, row) => sum + row.count, 0);
