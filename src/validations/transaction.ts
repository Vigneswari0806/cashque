import { z } from "zod";

export const transactionSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(80, "Title is too long"),
  // Kept as a string on purpose: "250.50" stays exactly "250.50" (no float rounding)
  amount: z
    .string()
    .trim()
    .min(1, "Amount is required")
    .regex(/^\d{1,10}(\.\d{1,2})?$/, "Enter a valid amount (up to 2 decimals)")
    .refine((v) => Number(v) > 0, "Amount must be greater than 0"),
  type: z.enum(["income", "expense"]),
  category: z.string().min(1, "Choose a category"),
  date: z.string().min(1, "Date is required"),
  description: z.string().max(200, "Maximum 200 characters").optional(),
  paymentMethod: z.string().optional(),
});

export type TransactionInput = z.infer<typeof transactionSchema>;
