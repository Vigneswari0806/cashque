"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  transactionSchema,
  type TransactionInput,
} from "@/validations/transaction";
import type { Transaction } from "@/types/transaction";
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  PAYMENT_METHODS,
} from "@/lib/constants";
import { todayISO } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { FormField } from "@/components/ui/form-field";

export function TransactionForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial?: Transaction;
  onSubmit: (values: TransactionInput) => void;
  onCancel: () => void;
}) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<TransactionInput>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      title: initial?.title ?? "",
      amount: initial?.amount ?? "",
      type: initial?.type ?? "expense",
      category: initial?.category ?? "",
      date: initial?.date ?? todayISO(),
      description: initial?.description ?? "",
      paymentMethod: initial?.paymentMethod ?? "",
    },
  });

  const type = watch("type");
  const categories: readonly string[] =
    type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div
        className="grid grid-cols-2 gap-2"
        role="group"
        aria-label="Transaction type"
      >
        {(["expense", "income"] as const).map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={type === t}
            onClick={() => {
              setValue("type", t);
              setValue("category", ""); // categories differ per type
            }}
            className={cn(
              "h-10 rounded-lg border text-sm font-semibold capitalize transition",
              type === t
                ? t === "income"
                  ? "border-income bg-income/10 text-income"
                  : "border-expense bg-expense/10 text-expense"
                : "hover:bg-muted"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <FormField label="Title" htmlFor="title" error={errors.title?.message}>
        <Input
          id="title"
          placeholder="e.g. Grocery shopping"
          aria-invalid={!!errors.title}
          {...register("title")}
        />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Amount (INR)" htmlFor="amount" error={errors.amount?.message}>
          <Input
            id="amount"
            inputMode="decimal"
            placeholder="0.00"
            aria-invalid={!!errors.amount}
            {...register("amount")}
          />
        </FormField>

        <FormField label="Date" htmlFor="date" error={errors.date?.message}>
          <Input
            id="date"
            type="date"
            className="dark:[color-scheme:dark]"
            aria-invalid={!!errors.date}
            {...register("date")}
          />
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Category" htmlFor="category" error={errors.category?.message}>
          <Select
            id="category"
            aria-invalid={!!errors.category}
            {...register("category")}
          >
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField label="Payment method (optional)" htmlFor="paymentMethod">
          <Select id="paymentMethod" {...register("paymentMethod")}>
            <option value="">Not specified</option>
            {PAYMENT_METHODS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </Select>
        </FormField>
      </div>

      <FormField
        label="Description (optional)"
        htmlFor="description"
        error={errors.description?.message}
      >
        <textarea
          id="description"
          rows={3}
          placeholder="Add a note..."
          aria-invalid={!!errors.description}
          className="w-full rounded-lg border bg-card px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent aria-[invalid=true]:border-expense"
          {...register("description")}
        />
      </FormField>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="accent" disabled={isSubmitting}>
          {initial ? "Save changes" : "Add transaction"}
        </Button>
      </div>
    </form>
  );
}
