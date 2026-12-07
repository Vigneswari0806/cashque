import type { Transaction } from "@/types/transaction";

// TEMPORARY mock data. Replaced by real database records in Phase 6.
export const mockTransactions: Transaction[] = [
  { id: "t1", title: "Salary - December", amount: "85000", type: "income", category: "Salary", date: "2026-12-01", description: "Monthly salary", paymentMethod: "Bank transfer" },
  { id: "t2", title: "House rent", amount: "18000", type: "expense", category: "Housing", date: "2026-12-02", paymentMethod: "Bank transfer" },
  { id: "t3", title: "Dinner order", amount: "540", type: "expense", category: "Food", date: "2026-12-03", paymentMethod: "UPI" },
  { id: "t4", title: "Metro card recharge", amount: "500", type: "expense", category: "Transport", date: "2026-12-03", paymentMethod: "UPI" },
  { id: "t5", title: "Online course", amount: "1999", type: "expense", category: "Education", date: "2026-12-04", description: "Frontend course", paymentMethod: "Card" },
  { id: "t6", title: "Movie tickets", amount: "750", type: "expense", category: "Entertainment", date: "2026-12-05", paymentMethod: "UPI" },
  { id: "t7", title: "Pharmacy", amount: "320.50", type: "expense", category: "Healthcare", date: "2026-12-05", paymentMethod: "Cash" },
  { id: "t8", title: "Freelance logo design", amount: "6500", type: "income", category: "Freelancing", date: "2026-12-06", paymentMethod: "UPI" },
  { id: "t9", title: "Groceries", amount: "2150", type: "expense", category: "Food", date: "2026-11-28", description: "Weekly groceries", paymentMethod: "UPI" },
  { id: "t10", title: "Headphones", amount: "3499", type: "expense", category: "Shopping", date: "2026-11-25", paymentMethod: "Card" },
  { id: "t11", title: "Restaurant lunch", amount: "1100", type: "expense", category: "Food", date: "2026-11-22", paymentMethod: "Card" },
  { id: "t12", title: "Birthday gift", amount: "1200", type: "expense", category: "Shopping", date: "2026-11-20", description: "Gift for a friend", paymentMethod: "Cash" },
  { id: "t13", title: "Cab to airport", amount: "890", type: "expense", category: "Transport", date: "2026-11-18", paymentMethod: "UPI" },
  { id: "t14", title: "Book purchase", amount: "650", type: "expense", category: "Education", date: "2026-11-15", paymentMethod: "UPI" },
  { id: "t15", title: "Electricity bill", amount: "1450", type: "expense", category: "Housing", date: "2026-11-12", paymentMethod: "UPI" },
  { id: "t16", title: "Salary - November", amount: "85000", type: "income", category: "Salary", date: "2026-11-01", description: "Monthly salary", paymentMethod: "Bank transfer" },
];
