import type { LucideIcon } from "lucide-react";
import { Card, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "income" | "expense";

const toneClass: Record<Tone, string> = {
  neutral: "text-foreground",
  income: "text-income",
  expense: "text-expense",
};

export function SummaryCard({
  title,
  value,
  icon: Icon,
  tone = "neutral",
}: {
  title: string;
  value: string;
  icon: LucideIcon;
  tone?: Tone;
}) {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <CardTitle>{title}</CardTitle>
        <div className="rounded-lg bg-muted p-2">
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <p className={cn("mt-3 text-2xl font-bold", toneClass[tone])}>{value}</p>
    </Card>
  );
}