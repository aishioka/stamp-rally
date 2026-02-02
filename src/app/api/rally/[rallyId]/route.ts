// src/app/api/rally/[rallyId]/route.ts
import { NextResponse } from 'next/server';
import { mockRallies } from '@/lib/mockRallyData'; // Using alias @/lib

interface Params {
  rallyId: string;
}

export async function GET(
  request: Request,
  { params }: { params: Params }
) {
  const { rallyId } = params;

  // Find the rally in mock data
  const rally = mockRallies.find((r) => r.id === rallyId);

  if (rally) {
    return NextResponse.json(rally);
  } else {
    return new NextResponse('Rally Not Found', { status: 404 });
  }
}
