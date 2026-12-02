import { Wallet, TrendingUp, TrendingDown, PiggyBank } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { formatINR } from "@/lib/format";

// TEMPORARY mock data, replaced with real database values in Phase 6
const stats = [
  { title: "Total balance", value: 124500, icon: Wallet, tone: "neutral" },
  { title: "Income", value: 85000, icon: TrendingUp, tone: "income" },
  { title: "Expenses", value: 42300, icon: TrendingDown, tone: "expense" },
  { title: "Monthly savings", value: 42700, icon: PiggyBank, tone: "neutral" },
] as const;

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" description="Your financial overview" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <SummaryCard
            key={s.title}
            title={s.title}
            value={formatINR(s.value)}
            icon={s.icon}
            tone={s.tone}
          />
        ))}
      </div>
    </>
  );
}