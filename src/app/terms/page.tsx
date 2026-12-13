import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Use — Seeker Pulse',
  description: 'Terms of Use for Seeker Pulse (app.seekerclub.pulse).',
};

const SUPPORT_EMAIL = 'support@seekerclub.app';

export default function TermsPage() {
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

        <h1 style={{ fontSize: 34, margin: '18px 0 6px', color: '#f8fafc' }}>Terms of Use</h1>
        <p style={{ color: '#94a3b8', fontSize: 14, marginTop: 0 }}>
          Effective Date: December 13, 2026 • App ID: app.seekerclub.pulse
        </p>

        <h2 style={{ fontSize: 20, marginTop: 28, color: '#f8fafc' }}>1. Acceptance of Terms</h2>
        <p>
          By downloading, installing, or using Seeker Pulse, you agree to these Terms of Use. If you
          do not agree, please discontinue use of the application.
        </p>

        <h2 style={{ fontSize: 20, marginTop: 28, color: '#f8fafc' }}>2. Non-Custodial Software</h2>
        <p>
          Seeker Pulse is a non-custodial interface for viewing Solana market data, setting local
          price alerts, and preparing on-chain token swap transactions. We never have access to your
          private keys, seed phrases, or funds. All transactions are reviewed and signed locally by
          you via Solana Mobile Wallet Adapter (including Seed Vault).
        </p>

        <h2 style={{ fontSize: 20, marginTop: 28, color: '#f8fafc' }}>3. No Financial Advice</h2>
        <p>
          Market prices, charts, volume metrics, and price alerts displayed in Seeker Pulse are
          provided for informational purposes only and do not constitute financial, investment, tax,
          or legal advice. Cryptocurrency markets are highly volatile, and you are solely
          responsible for your trading decisions.
        </p>

        <h2 style={{ fontSize: 20, marginTop: 28, color: '#f8fafc' }}>
          4. Third-Party Services &amp; On-Chain Transactions
        </h2>
        <p>
          Seeker Pulse integrates third-party market data (CoinGecko API) and decentralized swap
          routing (Jupiter). Blockchain transactions executed on Solana mainnet are irreversible and
          subject to network fees, slippage, and any disclosed swap or referral fees shown prior to
          signing. We are not responsible for third-party API downtime, price delays, or smart
          contract risks.
        </p>

        <h2 style={{ fontSize: 20, marginTop: 28, color: '#f8fafc' }}>
          5. Disclaimer of Warranties &amp; Limitation of Liability
        </h2>
        <p>
          Seeker Pulse is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis
          without warranties of any kind. Price alert delivery depends on device settings,
          connectivity, and third-party data availability. To the maximum extent permitted by law,
          Seeker Club and its developers are not liable for any direct, indirect, incidental, or
          financial losses arising from use of the app.
        </p>

        <h2 style={{ fontSize: 20, marginTop: 28, color: '#f8fafc' }}>6. Contact</h2>
        <p>
          For questions or support regarding these Terms, contact{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} style={{ color: '#a3e635' }}>
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </div>
    </main>
  );
}
