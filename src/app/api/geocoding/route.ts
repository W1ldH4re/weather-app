import { NextRequest, NextResponse } from 'next/server';
import { searchCity } from '@/lib/api/weather';

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q');
  if (!q) return NextResponse.json([]);

  try {
    const results = await searchCity(q);
    return NextResponse.json(results);
  } catch {
    return NextResponse.json({ error: 'Search failed' }, { status: 500 });
  }
}