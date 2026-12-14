export interface ApprovalGroup {
  category: string;
  approved: number;
  count: number;
}

export interface ModelResult {
  model: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  rocAuc: number;
  matrix: number[][];
}

export interface RocPoint {
  fpr: number;
  tpr: number;
}
