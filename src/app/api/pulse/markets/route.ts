import { NextResponse } from 'next/server';
import { fetchCoinGecko } from '@/lib/coingecko';

const SOLANA_IDS = [
  'solana',
  'jupiter-exchange-solana',
  'bonk',
  'jito-governance-token',
  'raydium',
  'dogwifcoin',
  'pyth-network',
  'render-token',
].join(',');

export async function GET() {
  try {
    const data = await fetchCoinGecko(
      `/coins/markets?vs_currency=usd&ids=${SOLANA_IDS}&order=market_cap_desc&per_page=15&page=1&sparkline=true&price_change_percentage=1h,24h,7d`,
      30
    );
    return NextResponse.json(
      { ok: true, attribution: 'Powered by CoinGecko', tokens: data },
      { headers: { 'Cache-Control': 's-maxage=30, stale-while-revalidate=60' } }
    );
  } catch (err) {
    return NextResponse.json({ ok: false, error: (err as Error).message }, { status: 500 });
  }
}
