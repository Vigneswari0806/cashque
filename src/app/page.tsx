export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">Cashque</h1>
      <p>Take control of your money. Make smarter financial decisions.</p>
      <button className="rounded-lg bg-accent px-5 py-2 font-semibold text-accent-foreground">
        Get started
      </button>
    </main>
  );
}