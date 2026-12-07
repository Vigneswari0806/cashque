"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import type { Transaction } from "@/types/transaction";
import type { TransactionInput } from "@/validations/transaction";
import { mockTransactions } from "@/lib/mock-data";
import { ALL_CATEGORIES } from "@/lib/constants";
import { formatDate, formatINR } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Modal } from "@/components/ui/modal";
import { TransactionForm } from "@/features/transactions/transaction-form";

type SortKey = "date" | "title" | "amount";
type SortState = { key: SortKey; dir: "asc" | "desc" };
type Filters = {
  search: string;
  type: "all" | "income" | "expense";
  category: string;
  from: string;
  to: string;
  page: number;
};

const PAGE_SIZE = 8;
const emptyFilters: Filters = {
  search: "",
  type: "all",
  category: "all",
  from: "",
  to: "",
  page: 1,
};

function SortHeader({
  label,
  sortKey,
  sort,
  onSort,
  className,
}: {
  label: string;
  sortKey: SortKey;
  sort: SortState;
  onSort: (key: SortKey) => void;
  className?: string;
}) {
  const active = sort.key === sortKey;
  const Icon = !active ? ArrowUpDown : sort.dir === "asc" ? ArrowUp : ArrowDown;
  return (
    <th
      scope="col"
      aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}
      className={cn("px-4 py-3 font-medium", className)}
    >
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className="inline-flex items-center gap-1 hover:text-foreground"
      >
        {label}
        <Icon className="h-3.5 w-3.5" />
      </button>
    </th>
  );
}

export function TransactionsView() {
  const [items, setItems] = useState<Transaction[]>(mockTransactions);
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [sort, setSort] = useState<SortState>({ key: "date", dir: "desc" });
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [deleting, setDeleting] = useState<Transaction | null>(null);

  // Any filter change sends you back to page 1
  function patchFilters(patch: Partial<Filters>) {
    setFilters((f) => ({ ...f, ...patch, page: 1 }));
  }

  function handleSort(key: SortKey) {
    setSort((s) =>
      s.key === key
        ? { key, dir: s.dir === "asc" ? "desc" : "asc" }
        : { key, dir: key === "title" ? "asc" : "desc" }
    );
    setFilters((f) => ({ ...f, page: 1 }));
  }

  const filtered = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    const list = items.filter((t) => {
      if (
        q &&
        !t.title.toLowerCase().includes(q) &&
        !(t.description ?? "").toLowerCase().includes(q)
      )
        return false;
      if (filters.type !== "all" && t.type !== filters.type) return false;
      if (filters.category !== "all" && t.category !== filters.category) return false;
      if (filters.from && t.date < filters.from) return false;
      if (filters.to && t.date > filters.to) return false;
      return true;
    });

    return list.sort((a, b) => {
      let c = 0;
      if (sort.key === "date") c = a.date.localeCompare(b.date);
      else if (sort.key === "title") c = a.title.localeCompare(b.title);
      else c = Number(a.amount) - Number(b.amount);
      return sort.dir === "asc" ? c : -c;
    });
  }, [items, filters, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(filters.page, totalPages);
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const hasActiveFilters =
    filters.search !== "" ||
    filters.type !== "all" ||
    filters.category !== "all" ||
    filters.from !== "" ||
    filters.to !== "";

  function openAdd() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(t: Transaction) {
    setEditing(t);
    setFormOpen(true);
  }

  function handleSave(values: TransactionInput) {
    if (editing) {
      setItems((prev) =>
        prev.map((t) => (t.id === editing.id ? { ...t, ...values } : t))
      );
      toast.success("Transaction updated");
    } else {
      const created: Transaction = { id: crypto.randomUUID(), ...values };
      setItems((prev) => [created, ...prev]);
      toast.success("Transaction added");
    }
    setFormOpen(false);
  }

  function confirmDelete() {
    if (!deleting) return;
    setItems((prev) => prev.filter((t) => t.id !== deleting.id));
    toast.success("Transaction deleted");
    setDeleting(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button variant="accent" onClick={openAdd}>
          <Plus className="h-4 w-4" />
          Add transaction
        </Button>
      </div>

      {/* Filters */}
      <Card className="space-y-3 p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            aria-label="Search transactions"
            placeholder="Search by title or description..."
            className="pl-9"
            value={filters.search}
            onChange={(e) => patchFilters({ search: e.target.value })}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Select
            aria-label="Filter by type"
            value={filters.type}
            onChange={(e) => patchFilters({ type: e.target.value as Filters["type"] })}
          >
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </Select>

          <Select
            aria-label="Filter by category"
            value={filters.category}
            onChange={(e) => patchFilters({ category: e.target.value })}
          >
            <option value="all">All categories</option>
            {ALL_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>

          <Input
            type="date"
            aria-label="From date"
            className="dark:[color-scheme:dark]"
            value={filters.from}
            onChange={(e) => patchFilters({ from: e.target.value })}
          />
          <Input
            type="date"
            aria-label="To date"
            className="dark:[color-scheme:dark]"
            value={filters.to}
            onChange={(e) => patchFilters({ to: e.target.value })}
          />
        </div>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>
            Showing {filtered.length} of {items.length} transactions
          </span>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={() => setFilters(emptyFilters)}>
              Clear filters
            </Button>
          )}
        </div>
      </Card>

      {/* Table or empty state */}
      {filtered.length === 0 ? (
        <Card className="py-14 text-center">
          <p className="font-semibold">
            {items.length === 0 ? "No transactions yet" : "No transactions match your filters"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {items.length === 0
              ? "Add your first transaction to get started."
              : "Try changing or clearing the filters."}
          </p>
          <div className="mt-5">
            {items.length === 0 ? (
              <Button variant="accent" onClick={openAdd}>
                <Plus className="h-4 w-4" />
                Add transaction
              </Button>
            ) : (
              <Button variant="outline" onClick={() => setFilters(emptyFilters)}>
                Clear filters
              </Button>
            )}
          </div>
        </Card>
      ) : (
        <Card className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-muted/60 text-muted-foreground">
                <tr>
                  <SortHeader label="Date" sortKey="date" sort={sort} onSort={handleSort} />
                  <SortHeader label="Title" sortKey="title" sort={sort} onSort={handleSort} />
                  <th scope="col" className="px-4 py-3 font-medium">
                    Category
                  </th>
                  <th scope="col" className="hidden px-4 py-3 font-medium md:table-cell">
                    Method
                  </th>
                  <SortHeader
                    label="Amount"
                    sortKey="amount"
                    sort={sort}
                    onSort={handleSort}
                    className="text-right"
                  />
                  <th scope="col" className="px-4 py-3 text-right font-medium">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {pageItems.map((t) => (
                  <tr key={t.id} className="hover:bg-muted/40">
                    <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                      {formatDate(t.date)}
                    </td>
                    <td className="px-4 py-3 font-medium">{t.title}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs">
                        {t.category}
                      </span>
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">
                      {t.paymentMethod || "-"}
                    </td>
                    <td
                      className={cn(
                        "whitespace-nowrap px-4 py-3 text-right font-semibold",
                        t.type === "income" ? "text-income" : "text-expense"
                      )}
                    >
                      {t.type === "income" ? "+" : "-"}
                      {formatINR(Number(t.amount))}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Edit ${t.title}`}
                        onClick={() => openEdit(t)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Delete ${t.title}`}
                        onClick={() => setDeleting(t)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t px-4 py-3 text-sm">
            <span className="text-muted-foreground">
              Page {page} of {totalPages}
            </span>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setFilters((f) => ({ ...f, page: page - 1 }))}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= totalPages}
                onClick={() => setFilters((f) => ({ ...f, page: page + 1 }))}
              >
                Next
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Add / Edit dialog */}
      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editing ? "Edit transaction" : "Add transaction"}
      >
        <TransactionForm
          initial={editing ?? undefined}
          onSubmit={handleSave}
          onCancel={() => setFormOpen(false)}
        />
      </Modal>

      {/* Delete confirmation */}
      <Modal
        open={!!deleting}
        onClose={() => setDeleting(null)}
        title="Delete transaction?"
      >
        {deleting && (
          <>
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">{deleting.title}</strong> (
              {formatINR(Number(deleting.amount))}) will be permanently removed.
              This cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setDeleting(null)}>
                Cancel
              </Button>
              <Button className="bg-expense text-background" onClick={confirmDelete}>
                Delete
              </Button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
