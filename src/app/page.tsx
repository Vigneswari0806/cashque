import Link from "next/link";
import {
  Wallet,
  ArrowLeftRight,
  PiggyBank,
  BarChart3,
  FileSpreadsheet,
  Target,
  ShieldCheck,
} from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: ArrowLeftRight,
    title: "Track every transaction",
    text: "Log income and expenses in seconds, then search, filter and sort your history.",
  },
  {
    icon: PiggyBank,
    title: "Smart budgets",
    text: "Set monthly limits per category and get warned before you overspend.",
  },
  {
    icon: BarChart3,
    title: "Clear analytics",
    text: "See where your money goes with trends, breakdowns and period comparisons.",
  },
  {
    icon: FileSpreadsheet,
    title: "CSV import and export",
    text: "Bring in existing records or download your data whenever you want.",
  },
  {
    icon: Target,
    title: "Savings goals",
    text: "Set a target and a deadline, then watch your progress grow.",
  },
  {
    icon: ShieldCheck,
    title: "Private by design",
    text: "Your data belongs to you. Every record is tied to your account only.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <Wallet className="h-6 w-6 text-accent" />
          Cashque
        </Link>
        <nav className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/login"
            className="inline-flex h-10 items-center rounded-lg px-4 text-sm font-semibold transition hover:bg-muted"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="inline-flex h-10 items-center rounded-lg bg-accent px-4 text-sm font-semibold text-accent-foreground transition hover:opacity-90"
          >
            Get started
          </Link>
        </nav>
      </header>

      <main>
        <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-28">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Take control of your <span className="text-accent">money.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Make smarter financial decisions. Cashque brings your income, expenses,
            budgets and savings into one clean dashboard.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-accent px-6 font-semibold text-accent-foreground transition hover:opacity-90"
            >
              Create free account
            </Link>
            <Link
              href="/login"
              className="inline-flex h-12 items-center justify-center rounded-lg border px-6 font-semibold transition hover:bg-muted"
            >
              Log in
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <Card key={title}>
                <div className="mb-4 inline-flex rounded-lg bg-muted p-2.5">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        (c) 2026 Cashque. Built with Next.js, Prisma and PostgreSQL.
      </footer>
    </div>
  );
}
