import Link from "next/link";
import { Wallet } from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      <Link href="/" className="mb-8 flex items-center gap-2 text-2xl font-bold">
        <Wallet className="h-7 w-7 text-accent" />
        Cashque
      </Link>
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}
