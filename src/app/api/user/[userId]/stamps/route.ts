// src/app/api/user/[userId]/stamps/route.ts
import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

interface Params {
  userId: string;
}

export async function GET(
  request: Request,
  { params }: { params: Params }
) {
  const { userId } = params;
  const { searchParams } = new URL(request.url);
  const rallyId = searchParams.get('rallyId');

  if (!userId) {
    return new NextResponse('Missing userId', { status: 400 });
  }

  if (!rallyId) {
    return new NextResponse('Missing rallyId query parameter', { status: 400 });
  }

  if (!db) {
    console.error("Firestore DB not initialized. Check Firebase environment variables.");
    return new NextResponse('Internal Server Error: Database not configured', { status: 500 });
  }

  const userRallyDocRef = doc(db, 'userStamps', `${userId}_${rallyId}`);

  try {
    const userRallyDoc = await getDoc(userRallyDocRef);

    if (userRallyDoc.exists()) {
      return NextResponse.json(userRallyDoc.data());
    } else {
      return NextResponse.json({ userId, rallyId, collectedStamps: [] });
    }
  } catch (error) {
    console.error('Error fetching user stamps:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
