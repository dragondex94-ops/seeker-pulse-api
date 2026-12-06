import { NextRequest, NextResponse } from 'next/server';
import { fetchCoinGecko } from '@/lib/coingecko';

export async function GET(req: NextRequest) {
  try {
    const q = (new URL(req.url).searchParams.get('q') || '').trim();
    if (!q) {
      return NextResponse.json({ ok: true, coins: [] });
    }

    // If looks like a Solana contract address (base58 32-44 chars), query Solana token info directly
    if (/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(q)) {
      const coin = await fetchCoinGecko(`/coins/solana/contract/${q}`, 60);
      return NextResponse.json({
        ok: true,
        attribution: 'Powered by CoinGecko',
        coins: coin?.id
          ? [{
              id: coin.id,
              symbol: (coin.symbol || '').toUpperCase(),
              name: coin.name,
              thumb: coin.image?.small || coin.image?.thumb,
              price_usd: coin.market_data?.current_price?.usd ?? null,
              change_24h: coin.market_data?.price_change_percentage_24h ?? null,
            }]
          : [],
      });
    }

    const res = await fetchCoinGecko(`/search?query=${encodeURIComponent(q)}`, 60);
    const coins = (res?.coins || []).slice(0, 10);
    return NextResponse.json(
      { ok: true, attribution: 'Powered by CoinGecko', coins },
      { headers: { 'Cache-Control': 's-maxage=60, stale-while-revalidate=120' } }
    );
  } catch (err) {
    return NextResponse.json({ ok: false, error: (err as Error).message }, { status: 500 });
  }
}
