import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy — Seeker Pulse',
  description: 'Privacy Policy for Seeker Pulse (app.seekerclub.pulse).',
};

const SUPPORT_EMAIL = 'support@seekerclub.app';

export default function PrivacyPage() {
  return (
    <main
      style={{
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        background: '#070815',
        color: '#e2e8f0',
        minHeight: '100vh',
        padding: '36px 20px 64px',
      }}
    >
      <div style={{ maxWidth: 760, margin: '0 auto', lineHeight: 1.7 }}>
        <Link href="/" style={{ color: '#a3e635', textDecoration: 'none', fontSize: 14 }}>
          ← Back to Seeker Pulse
        </Link>

        <h1 style={{ fontSize: 34, margin: '18px 0 6px', color: '#f8fafc' }}>Privacy Policy</h1>
        <p style={{ color: '#94a3b8', fontSize: 14, marginTop: 0 }}>
          Effective Date: December 13, 2026 • App ID: app.seekerclub.pulse
        </p>

        <h2 style={{ fontSize: 20, marginTop: 28, color: '#f8fafc' }}>1. Overview</h2>
        <p>
          Seeker Pulse respects your privacy. We do not require account registration, do not collect
          personal identity documents, and never collect or store your private keys or recovery
          phrases.
        </p>

        <h2 style={{ fontSize: 20, marginTop: 28, color: '#f8fafc' }}>2. Data We Process</h2>
        <ul style={{ paddingLeft: 20 }}>
          <li>
            <strong>Public Wallet Address:</strong> When you connect a wallet via Solana Mobile
            Wallet Adapter, your public Solana address is used solely to display your on-chain SOL
            balance and construct unsigned Jupiter swap transactions.
          </li>
          <li>
            <strong>Local App Preferences:</strong> Armed price alerts and UI preferences are stored
            locally on your device.
          </li>
          <li>
            <strong>API Proxy Requests:</strong> Token market queries are routed through our backend
            proxy to fetch CoinGecko market data and Jupiter swap quotes. Standard technical server
            logs (such as IP address and request timestamps) may be processed temporarily by our
            hosting provider (Vercel) for security and rate-limiting.
          </li>
        </ul>

        <h2 style={{ fontSize: 20, marginTop: 28, color: '#f8fafc' }}>3. Third-Party Services</h2>
        <p>
          To deliver core features, Seeker Pulse communicates with third-party infrastructure,
          including CoinGecko API (market data), Jupiter (swap quotes and routing), and public
          Solana RPC nodes. Any transactions you sign and broadcast are permanently recorded on the
          public Solana blockchain.
        </p>

        <h2 style={{ fontSize: 20, marginTop: 28, color: '#f8fafc' }}>
          4. Data Sharing &amp; Tracking
        </h2>
        <p>
          We do not sell, rent, or trade your data, and Seeker Pulse does not include third-party
          advertising SDKs or cross-app tracking.
        </p>

        <h2 style={{ fontSize: 20, marginTop: 28, color: '#f8fafc' }}>5. Contact</h2>
        <p>
          If you have any questions about this Privacy Policy, email us at{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} style={{ color: '#a3e635' }}>
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </div>
    </main>
  );
}
