/* eslint-disable */
import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import axios from "axios";
import { watchlist, holdings, positions } from "../data/data";
import { API_BASE_URL } from "../../apiConfig";

const MarketContext = createContext({
  quotes: {},
  tickDirections: {},
  source: "simulated",
  lastUpdated: null,
  refreshQuotes: () => {},
  addQuoteSymbol: () => {},
});

function buildInitialQuotes() {
  const initial = {
    "NIFTY 50": {
      price: 24180.5,
      prevClose: 24095.2,
      change: 85.3,
      percent: "+0.35%",
      isDown: false,
    },
    SENSEX: {
      price: 79850.25,
      prevClose: 79610.0,
      change: 240.25,
      percent: "+0.30%",
      isDown: false,
    },
  };

  const addItem = (name, price, percentStr) => {
    const parsedPct = parseFloat(String(percentStr || "0").replace("%", "")) || 0;
    const prevClose = parsedPct !== -100 ? price / (1 + parsedPct / 100) : price;
    const change = price - prevClose;
    initial[name] = {
      price: Number(price.toFixed(2)),
      prevClose: Number(prevClose.toFixed(2)),
      change: Number(change.toFixed(2)),
      percent: `${parsedPct >= 0 ? "+" : ""}${parsedPct.toFixed(2)}%`,
      isDown: parsedPct < 0,
    };
  };

  watchlist.forEach((s) => addItem(s.name, s.price, s.percent));
  holdings.forEach((s) => {
    if (!initial[s.name]) addItem(s.name, s.price, s.day);
  });
  positions.forEach((s) => {
    if (!initial[s.name]) addItem(s.name, s.price, s.day);
  });

  return initial;
}

export const MarketProvider = ({ children }) => {
  const [quotes, setQuotes] = useState(buildInitialQuotes);
  const [tickDirections, setTickDirections] = useState({});
  const [source, setSource] = useState("simulated");
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [extraSymbols, setExtraSymbols] = useState(() => {
    try {
      const saved = localStorage.getItem("finspirax_custom_watchlist");
      return saved ? JSON.parse(saved).map((s) => s.name) : [];
    } catch (_) {
      return [];
    }
  });

  const fetchLiveQuotes = useCallback(async (symbolsOverride) => {
    try {
      const syms = symbolsOverride || extraSymbols;
      const queryParam = syms && syms.length > 0 ? `?symbols=${encodeURIComponent(syms.join(","))}` : "";
      const { data } = await axios.get(`${API_BASE_URL}/api/market/quotes${queryParam}`, {
        timeout: 6000,
      });

      if (data && data.success && data.quotes && Object.keys(data.quotes).length > 0) {
        setQuotes((prev) => {
          const next = { ...prev };
          Object.entries(data.quotes).forEach(([symbol, quote]) => {
            if (quote && typeof quote.price === "number" && quote.price > 0) {
              next[symbol] = quote;
            }
          });
          return next;
        });
        setSource(data.source || "yahoo");
        setLastUpdated(new Date());
      }
    } catch (_) {
      // Backend offline or timeout: continue with live simulated ticks
    }
  }, [extraSymbols]);

  const addQuoteSymbol = useCallback((symbol, initialPrice) => {
    const cleanSym = String(symbol || "").trim().toUpperCase();
    if (!cleanSym) return;

    setQuotes((prev) => {
      if (prev[cleanSym]) return prev;
      const base = Number(initialPrice) > 0 ? Number(initialPrice) : 100.0;
      return {
        ...prev,
        [cleanSym]: {
          price: Number(base.toFixed(2)),
          prevClose: Number(base.toFixed(2)),
          change: 0,
          percent: "+0.00%",
          isDown: false,
        },
      };
    });

    setExtraSymbols((prev) => {
      const updated = prev.includes(cleanSym) ? prev : [...prev, cleanSym];
      fetchLiveQuotes(updated);
      return updated;
    });
  }, [fetchLiveQuotes]);

  // Poll backend free-API quotes every 25 seconds
  useEffect(() => {
    fetchLiveQuotes();
    const apiInterval = setInterval(fetchLiveQuotes, 25000);
    return () => clearInterval(apiInterval);
  }, [fetchLiveQuotes]);

  // Stream live up/down market ticks every 2.2 seconds for real-time movement
  useEffect(() => {
    const tickInterval = setInterval(() => {
      const changedDirs = {};

      setQuotes((prev) => {
        const next = { ...prev };
        const symbols = Object.keys(next);

        symbols.forEach((sym) => {
          // Update ~65% of symbols on each tick so movement feels organic
          if (Math.random() > 0.65) return;

          const current = next[sym];
          const deltaPct = (Math.random() - 0.49) * 0.0055; // +/- ~0.27%
          const newPrice = Math.max(1, Number((current.price * (1 + deltaPct)).toFixed(2)));
          if (newPrice === current.price) return;

          const prevClose = current.prevClose || current.price;
          const change = Number((newPrice - prevClose).toFixed(2));
          const pct = prevClose > 0 ? (change / prevClose) * 100 : 0;

          changedDirs[sym] = newPrice > current.price ? "up" : "down";

          next[sym] = {
            ...current,
            price: newPrice,
            change,
            percent: `${pct >= 0 ? "+" : ""}${pct.toFixed(2)}%`,
            isDown: pct < 0,
          };
        });

        return next;
      });

      setTickDirections(changedDirs);
      setLastUpdated(new Date());
    }, 2200);

    return () => clearInterval(tickInterval);
  }, []);

  return (
    <MarketContext.Provider
      value={{
        quotes,
        tickDirections,
        source,
        lastUpdated,
        refreshQuotes: fetchLiveQuotes,
        addQuoteSymbol,
      }}
    >
      {children}
    </MarketContext.Provider>
  );
};

export const useMarket = () => useContext(MarketContext);

export default MarketContext;
