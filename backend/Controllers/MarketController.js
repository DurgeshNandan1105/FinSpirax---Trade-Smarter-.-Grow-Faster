const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

// Mapping internal FinSpirax symbols to NSE / Yahoo / TwelveData symbols
const SYMBOL_MAP = {
  "NIFTY 50": { yahoo: "^NSEI", twelveData: "NIFTY:NSE" },
  SENSEX: { yahoo: "^BSESN", twelveData: "SENSEX:BSE" },
  INFY: { yahoo: "INFY.NS", twelveData: "INFY:NSE", finnhub: "INFY" },
  ONGC: { yahoo: "ONGC.NS", twelveData: "ONGC:NSE", finnhub: "ONGC.NS" },
  TCS: { yahoo: "TCS.NS", twelveData: "TCS:NSE", finnhub: "TCS.NS" },
  KPITTECH: { yahoo: "KPITTECH.NS", twelveData: "KPITTECH:NSE", finnhub: "KPITTECH.NS" },
  QUICKHEAL: { yahoo: "QUICKHEAL.NS", twelveData: "QUICKHEAL:NSE", finnhub: "QUICKHEAL.NS" },
  WIPRO: { yahoo: "WIPRO.NS", twelveData: "WIPRO:NSE", finnhub: "WIT" },
  "M&M": { yahoo: "M&M.NS", twelveData: "M&M:NSE", finnhub: "M&M.NS" },
  RELIANCE: { yahoo: "RELIANCE.NS", twelveData: "RELIANCE:NSE", finnhub: "RELIANCE.NS" },
  HUL: { yahoo: "HINDUNILVR.NS", twelveData: "HINDUNILVR:NSE", finnhub: "HINDUNILVR.NS" },
  BHARTIARTL: { yahoo: "BHARTIARTL.NS", twelveData: "BHARTIARTL:NSE" },
  HDFCBANK: { yahoo: "HDFCBANK.NS", twelveData: "HDFCBANK:NSE", finnhub: "HDB" },
  HINDUNILVR: { yahoo: "HINDUNILVR.NS", twelveData: "HINDUNILVR:NSE" },
  ITC: { yahoo: "ITC.NS", twelveData: "ITC:NSE" },
  SBIN: { yahoo: "SBIN.NS", twelveData: "SBIN:NSE" },
  TATAPOWER: { yahoo: "TATAPOWER.NS", twelveData: "TATAPOWER:NSE" },
};

const CACHE_TTL_MS = 20 * 1000; // 20 seconds cache to respect free-tier rate limits
let cachedResult = null;
let lastFetchTime = 0;

function formatQuote(price, prevClose) {
  const numPrice = Number(price);
  const numPrev = Number(prevClose) || numPrice;
  const change = numPrice - numPrev;
  const pct = numPrev > 0 ? (change / numPrev) * 100 : 0;
  return {
    price: Number(numPrice.toFixed(2)),
    prevClose: Number(numPrev.toFixed(2)),
    change: Number(change.toFixed(2)),
    percent: `${pct >= 0 ? "+" : ""}${pct.toFixed(2)}%`,
    isDown: pct < 0,
  };
}

async function fetchFromTwelveData(apiKey) {
  const entries = Object.entries(SYMBOL_MAP).filter(([, m]) => m.twelveData);
  const symbolsQuery = entries.map(([, m]) => m.twelveData).join(",");
  const url = `https://api.twelvedata.com/quote?symbol=${encodeURIComponent(symbolsQuery)}&apikey=${apiKey}`;

  const res = await fetch(url, { signal: AbortSignal.timeout(6000) });
  if (!res.ok) throw new Error(`TwelveData HTTP ${res.status}`);
  const data = await res.json();
  if (data.status === "error") throw new Error(data.message || "TwelveData error");

  const quotes = {};
  for (const [internalSymbol, mapping] of entries) {
    const item = data[mapping.twelveData];
    if (item && item.close && !item.code) {
      quotes[internalSymbol] = formatQuote(item.close, item.previous_close || item.open);
    }
  }
  if (Object.keys(quotes).length === 0) throw new Error("No valid quotes from TwelveData");
  return quotes;
}

async function fetchFromFinnhub(apiKey) {
  const entries = Object.entries(SYMBOL_MAP).filter(([, m]) => m.finnhub);
  const quotes = {};

  await Promise.all(
    entries.map(async ([internalSymbol, mapping]) => {
      try {
        const url = `https://finnhub.io/api/v1/quote?symbol=${encodeURIComponent(mapping.finnhub)}&token=${apiKey}`;
        const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
        if (!res.ok) return;
        const data = await res.json();
        if (data && typeof data.c === "number" && data.c > 0) {
          quotes[internalSymbol] = formatQuote(data.c, data.pc || data.c);
        }
      } catch (_) {
        // Ignore single symbol failure
      }
    })
  );

  if (Object.keys(quotes).length === 0) throw new Error("No valid quotes from Finnhub");
  return quotes;
}

async function fetchFromYahoo() {
  const entries = Object.entries(SYMBOL_MAP).filter(([, m]) => m.yahoo);
  const quotes = {};

  await Promise.all(
    entries.map(async ([internalSymbol, mapping]) => {
      try {
        const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(mapping.yahoo)}?interval=1d&range=1d`;
        const res = await fetch(url, {
          headers: { "User-Agent": "Mozilla/5.0" },
          signal: AbortSignal.timeout(5000),
        });
        if (!res.ok) return;
        const data = await res.json();
        const meta = data?.chart?.result?.[0]?.meta;
        if (meta && typeof meta.regularMarketPrice === "number" && meta.regularMarketPrice > 0) {
          quotes[internalSymbol] = formatQuote(
            meta.regularMarketPrice,
            meta.chartPreviousClose || meta.previousClose || meta.regularMarketPrice
          );
        }
      } catch (_) {
        // Ignore single symbol failure
      }
    })
  );

  if (Object.keys(quotes).length === 0) throw new Error("No valid quotes from Yahoo");
  return quotes;
}

module.exports.GetLiveQuotes = async (req, res) => {
  try {
    require("dotenv").config({ path: path.resolve(__dirname, "../.env"), override: true });

    const now = Date.now();
    if (cachedResult && now - lastFetchTime < CACHE_TTL_MS) {
      return res.status(200).json({ ...cachedResult, cached: true });
    }

    const twelveDataKey = (process.env.TWELVE_DATA_API_KEY || "").trim();
    const finnhubKey = (process.env.FINNHUB_API_KEY || "").trim();

    let quotes = null;
    let source = "simulated";

    // 1. Try Twelve Data (if free API key configured)
    if (twelveDataKey) {
      try {
        quotes = await fetchFromTwelveData(twelveDataKey);
        source = "twelvedata";
      } catch (err) {
        console.warn("TwelveData quote fetch failed:", err.message);
      }
    }

    // 2. Try Finnhub (if free API key configured)
    if (!quotes && finnhubKey) {
      try {
        quotes = await fetchFromFinnhub(finnhubKey);
        source = "finnhub";
      } catch (err) {
        console.warn("Finnhub quote fetch failed:", err.message);
      }
    }

    // 3. Try Yahoo Finance public endpoint (zero-key fallback)
    if (!quotes) {
      try {
        quotes = await fetchFromYahoo();
        source = "yahoo";
      } catch (err) {
        console.warn("Yahoo quote fetch failed, falling back to simulated ticks:", err.message);
      }
    }

    const payload = {
      success: true,
      source,
      timestamp: new Date().toISOString(),
      quotes: quotes || {},
    };

    if (quotes && Object.keys(quotes).length > 0) {
      cachedResult = payload;
      lastFetchTime = now;
    }

    return res.status(200).json(payload);
  } catch (error) {
    console.error("MarketController GetLiveQuotes error:", error);
    return res.status(200).json({
      success: true,
      source: "simulated",
      timestamp: new Date().toISOString(),
      quotes: {},
    });
  }
};
