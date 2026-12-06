const API_KEY = process.env.COINGECKO_API_KEY || '';
const TIER = (process.env.COINGECKO_TIER || 'pro').toLowerCase();

const BASE_URL =
  TIER === 'demo'
    ? 'https://api.coingecko.com/api/v3'
    : 'https://pro-api.coingecko.com/api/v3';

export async function fetchCoinGecko(path: string, revalidateSec = 30) {
  if (!API_KEY || API_KEY.includes('YOUR_COINGECKO_KEY')) {
    throw new Error('COINGECKO_API_KEY is not set in environment variables');
  }

  const headers: Record<string, string> = {
    Accept: 'application/json',
  };
  if (TIER === 'demo') {
    headers['x-cg-demo-api-key'] = API_KEY;
  } else {
    headers['x-cg-pro-api-key'] = API_KEY;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    headers,
    next: { revalidate: revalidateSec },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`CoinGecko error ${res.status}: ${text.slice(0, 160)}`);
  }
  return res.json();
}
