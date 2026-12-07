import { PageHeader } from "@/components/layout/page-header";
import { TransactionsView } from "@/features/transactions/transactions-view";

export default function TransactionsPage() {
  return (
    <>
      <PageHeader
        title="Transactions"
        description="Track and manage your income and expenses"
      />
      <TransactionsView />
    </>
  );
}
