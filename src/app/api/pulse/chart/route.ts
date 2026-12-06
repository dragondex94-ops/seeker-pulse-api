import { NextRequest, NextResponse } from 'next/server';
import { fetchCoinGecko } from '@/lib/coingecko';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = (searchParams.get('id') || 'solana').replace(/[^a-zA-Z0-9_-]/g, '');
    const days = ['1', '7', '30'].includes(searchParams.get('days') || '')
      ? searchParams.get('days')
      : '1';

    const data = await fetchCoinGecko(
      `/coins/${id}/market_chart?vs_currency=usd&days=${days}`,
      60
    );

    const rawPrices: [number, number][] = Array.isArray(data?.prices) ? data.prices : [];
    // Downsample to max ~48 points for crisp mobile rendering
    const step = Math.max(1, Math.floor(rawPrices.length / 48));
    const prices = rawPrices.filter((_, idx) => idx % step === 0 || idx === rawPrices.length - 1);

    return NextResponse.json(
      { ok: true, id, days, attribution: 'Powered by CoinGecko', prices },
      { headers: { 'Cache-Control': 's-maxage=60, stale-while-revalidate=120' } }
    );
  } catch (err) {
    return NextResponse.json({ ok: false, error: (err as Error).message }, { status: 500 });
  }
}
