// src/app/collect-qr/page.tsx
'use client';

export const dynamic = 'force-dynamic'; // Prevent prerendering

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CollectQrPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const rallyId = searchParams.get('rallyId');
  const spotId = searchParams.get('spotId');

  const [message, setMessage] = useState('スタンプを収集中...');
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  // TODO: Replace with actual user ID from authentication
  const userId = 'test-user-123'; 

  useEffect(() => {
    async function collectStamp() {
      if (!rallyId || !spotId || !userId) {
        setMessage('必要な情報が不足しています。');
        setStatus('error');
        return;
      }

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
            setMessage('スタンプを収集しました！');
            setStatus('success');
            // Optional: Redirect to rally detail page after a short delay
            setTimeout(() => {
              router.push(`/rally/${rallyId}`);
            }, 3000);
          } else {
            setMessage('このスタンプは既に収集済みです。');
            setStatus('success'); // Still a success in terms of operation
            setTimeout(() => {
              router.push(`/rally/${rallyId}`);
            }, 3000);
          }
        } else {
          const errorData = await res.json();
          setMessage(`スタンプ収集に失敗しました: ${errorData.message || res.statusText}`);
          setStatus('error');
        }
      } catch (err) {
        console.error('Error collecting stamp:', err);
        setMessage('スタンプ収集中に予期せぬエラーが発生しました。');
        setStatus('error');
      }
    }

    collectStamp();
  }, [rallyId, spotId, userId, router]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gray-100 text-center">
      <h1 className="text-3xl font-bold mb-4">スタンプ収集ページ</h1>
      <p className={`text-lg ${status === 'error' ? 'text-red-600' : 'text-gray-700'}`}>
        {message}
      </p>
      {status === 'success' && (
        <div className="mt-4 text-green-600">
          <p>ラリー詳細ページへ移動します...</p>
          <Link href={`/rally/${rallyId}`} className="text-blue-600 hover:underline">
            今すぐ移動
          </Link>
        </div>
      )}
      {status === 'error' && (
        <Link href="/" className="mt-4 text-blue-600 hover:underline">
          ホームに戻る
        </Link>
      )}
    </main>
  );
}
