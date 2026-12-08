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
  JIOFIN: { yahoo: "JIOFIN.NS", twelveData: "JIOFIN:NSE" },
};

// Popular NSE/Global stocks for instant offline/fallback search
const POPULAR_STOCKS = [
  { symbol: "JIOFIN", name: "Jio Financial Services Ltd", exchange: "NSE", yahoo: "JIOFIN.NS", twelveData: "JIOFIN:NSE", basePrice: 328.45 },
  { symbol: "RELIANCE", name: "Reliance Industries Ltd", exchange: "NSE", yahoo: "RELIANCE.NS", twelveData: "RELIANCE:NSE", basePrice: 2112.4 },
  { symbol: "TCS", name: "Tata Consultancy Services Ltd", exchange: "NSE", yahoo: "TCS.NS", twelveData: "TCS:NSE", basePrice: 3194.8 },
  { symbol: "INFY", name: "Infosys Ltd", exchange: "NSE", yahoo: "INFY.NS", twelveData: "INFY:NSE", basePrice: 1555.45 },
  { symbol: "HDFCBANK", name: "HDFC Bank Ltd", exchange: "NSE", yahoo: "HDFCBANK.NS", twelveData: "HDFCBANK:NSE", basePrice: 1522.35 },
  { symbol: "ICICIBANK", name: "ICICI Bank Ltd", exchange: "NSE", yahoo: "ICICIBANK.NS", twelveData: "ICICIBANK:NSE", basePrice: 1268.9 },
  { symbol: "SBIN", name: "State Bank of India", exchange: "NSE", yahoo: "SBIN.NS", twelveData: "SBIN:NSE", basePrice: 814.2 },
  { symbol: "TATAMOTORS", name: "Tata Motors Ltd", exchange: "NSE", yahoo: "TATAMOTORS.NS", twelveData: "TATAMOTORS:NSE", basePrice: 912.6 },
  { symbol: "TATASTEEL", name: "Tata Steel Ltd", exchange: "NSE", yahoo: "TATASTEEL.NS", twelveData: "TATASTEEL:NSE", basePrice: 154.3 },
  { symbol: "TATAPOWER", name: "Tata Power Company Ltd", exchange: "NSE", yahoo: "TATAPOWER.NS", twelveData: "TATAPOWER:NSE", basePrice: 422.15 },
  { symbol: "ZOMATO", name: "Zomato Ltd", exchange: "NSE", yahoo: "ZOMATO.NS", twelveData: "ZOMATO:NSE", basePrice: 264.8 },
  { symbol: "BHARTIARTL", name: "Bharti Airtel Ltd", exchange: "NSE", yahoo: "BHARTIARTL.NS", twelveData: "BHARTIARTL:NSE", basePrice: 1592.4 },
  { symbol: "ITC", name: "ITC Ltd", exchange: "NSE", yahoo: "ITC.NS", twelveData: "ITC:NSE", basePrice: 482.5 },
  { symbol: "WIPRO", name: "Wipro Ltd", exchange: "NSE", yahoo: "WIPRO.NS", twelveData: "WIPRO:NSE", basePrice: 577.75 },
  { symbol: "ADANIENT", name: "Adani Enterprises Ltd", exchange: "NSE", yahoo: "ADANIENT.NS", twelveData: "ADANIENT:NSE", basePrice: 2498.0 },
  { symbol: "BAJFINANCE", name: "Bajaj Finance Ltd", exchange: "NSE", yahoo: "BAJFINANCE.NS", twelveData: "BAJFINANCE:NSE", basePrice: 6890.5 },
  { symbol: "MARUTI", name: "Maruti Suzuki India Ltd", exchange: "NSE", yahoo: "MARUTI.NS", twelveData: "MARUTI:NSE", basePrice: 11240.0 },
  { symbol: "LT", name: "Larsen & Toubro Ltd", exchange: "NSE", yahoo: "LT.NS", twelveData: "LT:NSE", basePrice: 3645.2 },
  { symbol: "AXISBANK", name: "Axis Bank Ltd", exchange: "NSE", yahoo: "AXISBANK.NS", twelveData: "AXISBANK:NSE", basePrice: 1154.8 },
  { symbol: "SUNPHARMA", name: "Sun Pharmaceutical Industries", exchange: "NSE", yahoo: "SUNPHARMA.NS", twelveData: "SUNPHARMA:NSE", basePrice: 1812.3 },
  { symbol: "TITAN", name: "Titan Company Ltd", exchange: "NSE", yahoo: "TITAN.NS", twelveData: "TITAN:NSE", basePrice: 3320.6 },
  { symbol: "ONGC", name: "Oil & Natural Gas Corp Ltd", exchange: "NSE", yahoo: "ONGC.NS", twelveData: "ONGC:NSE", basePrice: 256.8 },
  { symbol: "M&M", name: "Mahindra & Mahindra Ltd", exchange: "NSE", yahoo: "M&M.NS", twelveData: "M&M:NSE", basePrice: 2980.4 },
  { symbol: "KPITTECH", name: "KPIT Technologies Ltd", exchange: "NSE", yahoo: "KPITTECH.NS", twelveData: "KPITTECH:NSE", basePrice: 1420.5 },
  { symbol: "AAPL", name: "Apple Inc.", exchange: "NASDAQ", yahoo: "AAPL", twelveData: "AAPL", basePrice: 229.8 },
  { symbol: "MSFT", name: "Microsoft Corporation", exchange: "NASDAQ", yahoo: "MSFT", twelveData: "MSFT", basePrice: 425.1 },
  { symbol: "NVDA", name: "NVIDIA Corporation", exchange: "NASDAQ", yahoo: "NVDA", twelveData: "NVDA", basePrice: 138.6 },
  { symbol: "GOOGL", name: "Alphabet Inc.", exchange: "NASDAQ", yahoo: "GOOGL", twelveData: "GOOGL", basePrice: 176.4 },
  { symbol: "TSLA", name: "Tesla, Inc.", exchange: "NASDAQ", yahoo: "TSLA", twelveData: "TSLA", basePrice: 352.2 },
];

const CACHE_TTL_MS = 60 * 1000; // 60 seconds cache to stay within Twelve Data's 8 credits/min free tier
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
  // Twelve Data free tier allows max 8 API credits/minute, so cap batch at 8 symbols
  const entries = Object.entries(SYMBOL_MAP)
    .filter(([, m]) => m.twelveData && !m.twelveData.includes("NIFTY") && !m.twelveData.includes("SENSEX"))
    .slice(0, 8);
  const symbolsQuery = entries.map(([, m]) => m.twelveData).join(",");
  const url = `https://api.twelvedata.com/quote?symbol=${encodeURIComponent(symbolsQuery)}&apikey=${apiKey}`;

  const res = await fetch(url, { signal: AbortSignal.timeout(6000) });
  if (!res.ok) throw new Error(`TwelveData HTTP ${res.status}`);
  const data = await res.json();
  if (data.status === "error") throw new Error(data.message || "TwelveData error");

  const quotes = {};
  for (const [internalSymbol, mapping] of entries) {
    const item = entries.length === 1 ? data : data[mapping.twelveData];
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

    // Register any extra custom symbols requested by the user's watchlist
    if (req.query.symbols) {
      const requested = String(req.query.symbols)
        .split(",")
        .map((s) => s.trim().toUpperCase())
        .filter(Boolean);
      let addedNew = false;
      for (const sym of requested) {
        if (!SYMBOL_MAP[sym]) {
          const pop = POPULAR_STOCKS.find((p) => p.symbol === sym);
          SYMBOL_MAP[sym] = pop
            ? { yahoo: pop.yahoo, twelveData: pop.twelveData, finnhub: sym }
            : { yahoo: sym.includes(".") ? sym : `${sym}.NS`, twelveData: sym.includes(":") ? sym : `${sym}:NSE`, finnhub: sym };
          addedNew = true;
        }
      }
      if (addedNew) {
        cachedResult = null;
      }
    }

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

    // 3. Fill any missing symbols (e.g. indices or plan-restricted tickers) from Yahoo Finance
    if (!quotes || Object.keys(quotes).length < Object.keys(SYMBOL_MAP).length) {
      try {
        const yahooQuotes = await fetchFromYahoo();
        quotes = { ...yahooQuotes, ...(quotes || {}) };
        if (source === "simulated") source = "yahoo";
      } catch (err) {
        if (!quotes) {
          console.warn("Yahoo quote fetch failed, falling back to simulated ticks:", err.message);
        }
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

module.exports.SearchStocks = async (req, res) => {
  try {
    const query = String(req.query.q || "").trim();
    if (!query) {
      return res.status(200).json({ success: true, results: [] });
    }

    const qLower = query.toLowerCase();
    const resultsMap = new Map();

    // 1. Instant match against popular NSE & global stocks (e.g. "jio" -> JIOFIN)
    for (const item of POPULAR_STOCKS) {
      if (
        item.symbol.toLowerCase().includes(qLower) ||
        item.name.toLowerCase().includes(qLower)
      ) {
        resultsMap.set(item.symbol, {
          symbol: item.symbol,
          name: item.name,
          exchange: item.exchange,
          yahoo: item.yahoo,
          twelveData: item.twelveData,
          price: item.basePrice,
        });
      }
    }

    // 2. Also query Yahoo Finance Search API (zero-key) for broader symbol discovery
    try {
      const url = `https://query1.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(query)}&quotesCount=6&newsCount=0`;
      const resp = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0" },
        signal: AbortSignal.timeout(4000),
      });
      if (resp.ok) {
        const data = await resp.json();
        const quotes = Array.isArray(data?.quotes) ? data.quotes : [];
        for (const q of quotes) {
          if (!q.symbol || (q.quoteType !== "EQUITY" && q.quoteType !== "ETF")) continue;
          const cleanSym = q.symbol.replace(/\.(NS|BO)$/i, "").toUpperCase();
          if (!resultsMap.has(cleanSym)) {
            const isIndian = q.symbol.endsWith(".NS") || q.symbol.endsWith(".BO");
            resultsMap.set(cleanSym, {
              symbol: cleanSym,
              name: q.shortname || q.longname || cleanSym,
              exchange: q.exchDisp || (isIndian ? "NSE" : "GLOBAL"),
              yahoo: q.symbol,
              twelveData: isIndian ? `${cleanSym}:NSE` : cleanSym,
              price: null,
            });
          }
        }
      }
    } catch (_) {
      // Offline/timeout fallback uses POPULAR_STOCKS matches
    }

    return res.status(200).json({
      success: true,
      results: Array.from(resultsMap.values()).slice(0, 8),
    });
  } catch (error) {
    console.error("MarketController SearchStocks error:", error);
    return res.status(200).json({ success: true, results: [] });
  }
};
