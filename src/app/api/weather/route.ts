import { NextRequest, NextResponse } from 'next/server';
import { fetchWeather } from '@/lib/api/weather';

export async function GET(req: NextRequest) {
  const lat = req.nextUrl.searchParams.get('lat');
  const lon = req.nextUrl.searchParams.get('lon');

  if (!lat || !lon) {
    return NextResponse.json(
      { error: 'Missing lat/lon' },
      { status: 400 }
    );
  }

  try {
    const data = await fetchWeather(parseFloat(lat), parseFloat(lon));
    return NextResponse.json(data, {
      headers: { 'Cache-Control': 's-maxage=600, stale-while-revalidate' },
    });
  } catch (e) {
    return NextResponse.json({ error: 'Fetch failed' }, { status: 500 });
  }
}