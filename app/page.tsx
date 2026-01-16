import Link from "next/link";

export default function Home() {
  return (
    <main className="p-8 text-center">
      <h1 className="text-4xl font-bold">Market Intelligence Dashboard</h1>
      <p className="mt-4 text-gray-400">
        Global + Indian stocks • Live data • Real news
      </p>
      <Link href="/dashboard">
        <button className="mt-6 px-6 py-3 bg-green-600 rounded">
          Open Dashboard
        </button>
      </Link>
    </main>
  );
}
