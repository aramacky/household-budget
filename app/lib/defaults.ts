import { Category } from "../types";

export const DEFAULT_CATEGORIES: Category[] = [
  { id: "income-salary", name: "給与", type: "income", color: "#22c55e" },
  { id: "income-other", name: "その他収入", type: "income", color: "#86efac" },
  { id: "expense-food", name: "食費", type: "expense", color: "#f97316" },
  { id: "expense-transport", name: "交通費", type: "expense", color: "#3b82f6" },
  { id: "expense-utility", name: "光熱費", type: "expense", color: "#a855f7" },
  { id: "expense-insurance", name: "保険", type: "expense", color: "#ec4899" },
  { id: "expense-card", name: "カード引き落とし", type: "expense", color: "#ef4444" },
  { id: "expense-other", name: "その他支出", type: "expense", color: "#94a3b8" },
];
