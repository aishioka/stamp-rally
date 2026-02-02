// src/app/api/user/[userId]/rallies/route.ts
import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

interface Params {
  userId: string;
}

export async function GET(
  request: Request,
  { params }: { params: Params }
) {
  const { userId } = params;

  if (!userId) {
    return new NextResponse('Missing userId', { status: 400 });
  }
  
  if (!db) {
    console.error("Firestore DB not initialized. Check Firebase environment variables.");
    return new NextResponse('Internal Server Error: Database not configured', { status: 500 });
  }

  const userStampsCollectionRef = collection(db, 'userStamps');
  const q = query(userStampsCollectionRef, where('userId', '==', userId));

  try {
    const querySnapshot = await getDocs(q);
    const userRallies: { rallyId: string; collectedStamps: string[] }[] = [];

    querySnapshot.forEach((doc) => {
      userRallies.push({
        rallyId: doc.data().rallyId,
        collectedStamps: doc.data().collectedStamps,
      });
    });

    return NextResponse.json(userRallies);
  } catch (error) {
    console.error('Error fetching user rallies:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
