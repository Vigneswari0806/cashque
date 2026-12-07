export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  title: string;
  // Money is kept as a STRING, never a float. See the notes below.
  amount: string;
  type: TransactionType;
  category: string;
  date: string; // "YYYY-MM-DD"
  description?: string;
  paymentMethod?: string;
}
