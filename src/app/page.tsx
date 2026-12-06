export default function Home() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 32, background: '#070815', color: '#f8fafc', minHeight: '100vh' }}>
      <h1>Seeker Pulse API Proxy</h1>
      <p>Powered by CoinGecko API. Endpoints: /api/pulse/markets, /api/pulse/chart, /api/pulse/search</p>
    </main>
  );
}
