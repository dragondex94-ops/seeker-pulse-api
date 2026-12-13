import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Seeker Pulse — Real-Time Solana Markets, Alerts & 1-Tap Swaps',
  description:
    'Native Android market tracker, instant price alerts, and 1-tap Jupiter swaps built for Solana Seeker. Powered by CoinGecko API.',
};

const SUPPORT_EMAIL = 'support@seekerclub.app';

export default function Home() {
  return (
    <main
      style={{
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        background: 'radial-gradient(circle at top, #181236 0%, #070815 60%)',
        color: '#f8fafc',
        minHeight: '100vh',
        padding: '28px 20px 56px',
      }}
    >
      <div style={{ maxWidth: 920, margin: '0 auto' }}>
        <header
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
            paddingBottom: 28,
            borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
                fontWeight: 700,
              }}
            >
              ⚡
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>Seeker Pulse</div>
              <div style={{ fontSize: 12, color: '#a3e635' }}>Powered by CoinGecko</div>
            </div>
          </div>

          <nav style={{ display: 'flex', gap: 20, fontSize: 14 }}>
            <Link href="/terms" style={{ color: '#cbd5e1', textDecoration: 'none' }}>
              Terms of Use
            </Link>
            <Link href="/privacy" style={{ color: '#cbd5e1', textDecoration: 'none' }}>
              Privacy Policy
            </Link>
            <a
              href="https://github.com/dragondex94-ops/seeker-pulse"
              target="_blank"
              rel="noreferrer"
              style={{ color: '#cbd5e1', textDecoration: 'none' }}
            >
              GitHub
            </a>
          </nav>
        </header>

        <section style={{ padding: '52px 0 40px' }}>
          <div
            style={{
              display: 'inline-block',
              padding: '6px 12px',
              borderRadius: 999,
              background: 'rgba(139, 92, 246, 0.16)',
              border: '1px solid rgba(139, 92, 246, 0.4)',
              color: '#c4b5fd',
              fontSize: 13,
              fontWeight: 600,
              marginBottom: 18,
            }}
          >
            Built for Solana Seeker • Android dApp
          </div>

          <h1
            style={{
              fontSize: 'clamp(32px, 5vw, 52px)',
              lineHeight: 1.1,
              margin: '0 0 18px',
              fontWeight: 800,
              letterSpacing: '-0.02em',
            }}
          >
            Real-Time Solana Markets, Price Alerts &amp; 1-Tap Swaps
          </h1>

          <p
            style={{
              fontSize: 18,
              lineHeight: 1.6,
              color: '#94a3b8',
              maxWidth: 680,
              margin: '0 0 28px',
            }}
          >
            Seeker Pulse is a native mobile companion for Solana Seeker. Track live token prices and
            interactive charts, arm custom price alerts with Android push notifications, and execute
            fast Jupiter swaps signed natively through Seed Vault.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
            <a
              href="https://github.com/dragondex94-ops/seeker-pulse/releases/tag/v1.0.0"
              target="_blank"
              rel="noreferrer"
              style={{
                padding: '13px 22px',
                borderRadius: 12,
                background: '#a3e635',
                color: '#070815',
                fontWeight: 700,
                fontSize: 15,
                textDecoration: 'none',
              }}
            >
              Download APK (v1.0.0)
            </a>
            <a
              href="https://youtu.be/jHC2npC_hLw"
              target="_blank"
              rel="noreferrer"
              style={{
                padding: '13px 22px',
                borderRadius: 12,
                background: 'rgba(139, 92, 246, 0.18)',
                border: '1px solid rgba(139, 92, 246, 0.5)',
                color: '#f8fafc',
                fontWeight: 600,
                fontSize: 15,
                textDecoration: 'none',
              }}
            >
              Watch Demo Video
            </a>
          </div>
        </section>

        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 18,
            marginBottom: 48,
          }}
        >
          {[
            {
              title: 'Live CoinGecko Markets',
              text: 'Real-time prices, 24h volume, market cap, and 1H / 24H / 7D charts for top Solana tokens, plus instant lookup by ticker or contract address.',
            },
            {
              title: 'Native Price Alerts',
              text: 'Arm custom percentage target watchers (+5% to +50%) and get instant Android push notifications with haptic feedback when targets hit.',
            },
            {
              title: '1-Tap Jupiter Swaps',
              text: 'Swap SOL into Solana tokens via Jupiter routing and sign transactions directly on-device using Solana Mobile Wallet Adapter and Seed Vault.',
            },
          ].map((item) => (
            <div
              key={item.title}
              style={{
                background: 'rgba(15, 17, 36, 0.85)',
                border: '1px solid rgba(148, 163, 184, 0.16)',
                borderRadius: 16,
                padding: 22,
              }}
            >
              <h2 style={{ fontSize: 18, margin: '0 0 10px', color: '#f8fafc' }}>{item.title}</h2>
              <p style={{ fontSize: 14, lineHeight: 1.6, color: '#94a3b8', margin: 0 }}>
                {item.text}
              </p>
            </div>
          ))}
        </section>

        <footer
          style={{
            paddingTop: 24,
            borderTop: '1px solid rgba(148, 163, 184, 0.14)',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            fontSize: 13,
            color: '#94a3b8',
          }}
        >
          <div>© 2026 Seeker Club • Seeker Pulse (app.seekerclub.pulse)</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <Link href="/terms" style={{ color: '#cbd5e1', textDecoration: 'none' }}>
              Terms of Use
            </Link>
            <Link href="/privacy" style={{ color: '#cbd5e1', textDecoration: 'none' }}>
              Privacy Policy
            </Link>
            <a href={`mailto:${SUPPORT_EMAIL}`} style={{ color: '#cbd5e1', textDecoration: 'none' }}>
              {SUPPORT_EMAIL}
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
