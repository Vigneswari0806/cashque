export const EXPENSE_CATEGORIES = [
  "Food",
  "Shopping",
  "Transport",
  "Education",
  "Healthcare",
  "Entertainment",
  "Housing",
  "Other",
] as const;

export const INCOME_CATEGORIES = ["Salary", "Freelancing", "Other"] as const;

export const ALL_CATEGORIES = Array.from(
  new Set<string>([...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES])
);

export const PAYMENT_METHODS = ["UPI", "Card", "Cash", "Bank transfer", "Other"] as const;
