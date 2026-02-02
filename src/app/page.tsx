// src/app/page.tsx
import Link from 'next/link';
import { mockRallies } from '@/lib/mockRallyData';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-8 bg-gray-100">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
        Stamp Rally App
      </h1>

      <section className="w-full max-w-2xl bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">開催中のスタンプラリー</h2>
        {mockRallies.length === 0 ? (
          <p className="text-gray-600">現在、開催中のスタンプラリーはありません。</p>
        ) : (
          <ul className="space-y-4">
            {mockRallies.map((rally) => (
              <li key={rally.id} className="border-b pb-4 last:border-b-0 last:pb-0">
                <Link href={`/rally/${rally.id}`} className="block hover:bg-gray-50 p-3 rounded-md transition-colors">
                  <h3 className="text-xl font-medium text-blue-600">{rally.name}</h3>
                  <p className="text-gray-600 text-sm mt-1">{rally.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <footer className="mt-8 text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Stamp Rally App. All rights reserved.
      </footer>
    </main>
  );
}