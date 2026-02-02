// src/app/collect-qr/page.tsx
import { Suspense } from 'react';
import CollectQrClient from './CollectQrClient';

export default function CollectQrPageWrapper() {
  return (
    <Suspense fallback={<div>QR収集ページを読み込み中...</div>}>
      <CollectQrClient />
    </Suspense>
  );
}
