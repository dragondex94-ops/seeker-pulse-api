# Seeker Pulse — CoinGecko Proxy API

Secure serverless proxy for **Seeker Pulse** so the CoinGecko API key is never stored inside the Android APK.

## Deploy to Vercel
1. Push this folder to a GitHub repository and import it on Vercel.
2. Add Environment Variables in Vercel:
   - `COINGECKO_API_KEY` = your CoinGecko Analyst API key
   - `COINGECKO_TIER` = `pro` (or `demo` if using a free Demo key)
3. Deploy and copy your `https://your-project.vercel.app` URL into the Expo app.
