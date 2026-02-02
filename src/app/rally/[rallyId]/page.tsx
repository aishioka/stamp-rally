// src/app/rally/[rallyId]/page.tsx
'use client'; // This page needs client-side interactivity for collecting stamps

import Link from 'next/link';
import { notFound, useRouter } from 'next/navigation'; // Import useRouter
import { Rally, StampSpot } from '@/lib/types';
import StampCard from '@/components/StampCard'; // Import StampCard component
import { useState, useEffect } from 'react'; // Import useState and useEffect

// Helper function to fetch rally data
async function getRally(rallyId: string): Promise<Rally | null> {
  const baseUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/rally/${rallyId}`, { cache: 'no-store' });
  
  if (!res.ok) {
    return null;
  }
  return res.json();
}

// Helper function to fetch user's collected stamps
async function fetchUserStamps(userId: string, rallyId: string): Promise<string[]> {
  const baseUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/user/${userId}/stamps?rallyId=${rallyId}`, { cache: 'no-store' });
  if (!res.ok) {
    console.error(`Failed to fetch user stamps for user ${userId}, rally ${rallyId}`);
    return [];
  }
  const data = await res.json();
  return data.collectedStamps || [];
}

interface RallyDetailPageProps {
  params: {
    rallyId: string;
  };
}

export default function RallyDetailPage({ params }: RallyDetailPageProps) {
  const { rallyId } = params;
  const router = useRouter(); // Initialize useRouter

  const [rally, setRally] = useState<Rally | null>(null);
  const [collectedSpotIds, setCollectedSpotIds] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // TODO: Replace with actual user ID from authentication
  const userId = 'test-user-123'; 

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const fetchedRally = await getRally(rallyId);
        if (!fetchedRally) {
          notFound(); // Use Next.js notFound helper
          return;
        }
        setRally(fetchedRally);

        const fetchedCollectedSpotIds = await fetchUserStamps(userId, rallyId);
        setCollectedSpotIds(fetchedCollectedSpotIds);
      } catch (err) {
        console.error("Error loading rally data:", err);
        setError("データの読み込み中にエラーが発生しました。");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [rallyId, userId]); // Depend on rallyId and userId

  const handleCollectStamp = async (spotId: string) => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    try {
      const res = await fetch(`${baseUrl}/api/stamp/collect`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId, rallyId, spotId }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.collected) {
          // If stamp was newly collected, update the UI
          setCollectedSpotIds((prev) => [...prev, spotId]);
          // Optionally, show a success message
          alert('スタンプを収集しました！');
        } else {
          // Stamp was already collected
          alert('このスタンプは既に収集済みです。');
        }
        // router.refresh(); // Invalidate cache and re-fetch data from server
      } else {
        const errorData = await res.json();
        alert(`スタンプ収集に失敗しました: ${errorData.message || res.statusText}`);
      }
    } catch (err) {
      console.error('Error collecting stamp:', err);
      alert('スタンプ収集中に予期せぬエラーが発生しました。');
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gray-100">
        <p>読み込み中...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gray-100">
        <p className="text-red-500">{error}</p>
      </main>
    );
  }

  if (!rally) {
    // This case should be handled by notFound() earlier, but as a fallback
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gray-100">
        <p>スタンプラリーが見つかりませんでした。</p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center p-8 bg-gray-100">
      <Link href="/" className="self-start mb-4 text-blue-600 hover:underline">
        &larr; スタンプラリー一覧へ戻る
      </Link>

      <section className="w-full max-w-2xl bg-white p-6 rounded-lg shadow-md mb-8">
        <h1 className="text-3xl font-bold text-blue-700 mb-2">{rally.name}</h1>
        <p className="text-gray-700 mb-4">{rally.description}</p>

        <div className="mt-8">
            <StampCard rally={rally} collectedSpotIds={collectedSpotIds} />
        </div>

        <h2 className="text-2xl font-semibold mb-4 mt-8 text-gray-800">スタンプスポット一覧</h2>
        <ul className="space-y-4">
          {rally.spots.map((spot: StampSpot) => (
            <li key={spot.id} className="border-b pb-4 last:border-b-0 last:pb-0 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-medium text-gray-800">{spot.name}</h3>
                <p className="text-gray-600 text-sm mt-1">ヒント: {spot.hint}</p>
              </div>
              <button
                onClick={() => handleCollectStamp(spot.id)}
                disabled={collectedSpotIds.includes(spot.id)}
                className={`px-4 py-2 rounded-md text-white font-semibold transition-colors
                  ${collectedSpotIds.includes(spot.id) ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'}
                `}
              >
                {collectedSpotIds.includes(spot.id) ? '収集済み' : 'スタンプを収集'}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-8 text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Stamp Rally App. All rights reserved.
      </footer>
    </main>
  );
}
