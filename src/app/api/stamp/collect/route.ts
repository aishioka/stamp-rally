// src/app/api/stamp/collect/route.ts
import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase'; // Import Firestore db instance
import { doc, getDoc, setDoc, updateDoc, arrayUnion } from 'firebase/firestore';

export async function POST(request: Request) {
  const { userId, rallyId, spotId } = await request.json();

  if (!userId || !rallyId || !spotId) {
    return new NextResponse('Missing userId, rallyId, or spotId', { status: 400 });
  }

  if (!db) {
    console.error("Firestore DB not initialized. Check Firebase environment variables.");
    return new NextResponse('Internal Server Error: Database not configured', { status: 500 });
  }

  // Reference to the user's stamp document for this specific rally
  const userRallyDocRef = doc(db, 'userStamps', `${userId}_${rallyId}`);

  try {
    const userRallyDoc = await getDoc(userRallyDocRef);

    if (userRallyDoc.exists()) {
      // If document exists, update the collectedStamps array
      const data = userRallyDoc.data();
      if (data.collectedStamps && data.collectedStamps.includes(spotId)) {
        return NextResponse.json({ message: 'Stamp already collected', collected: false }, { status: 200 });
      }
      await updateDoc(userRallyDocRef, {
        collectedStamps: arrayUnion(spotId),
      });
      return NextResponse.json({ message: 'Stamp collected successfully', collected: true }, { status: 200 });
    } else {
      // If document does not exist, create it with the first collected stamp
      await setDoc(userRallyDocRef, {
        userId,
        rallyId,
        collectedStamps: [spotId],
      });
      return NextResponse.json({ message: 'Stamp collected successfully (new rally started)', collected: true }, { status: 201 });
    }
  } catch (error) {
    console.error('Error collecting stamp:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
