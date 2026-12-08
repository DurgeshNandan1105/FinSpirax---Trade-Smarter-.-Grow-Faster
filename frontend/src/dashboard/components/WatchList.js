/* eslint-disable */
import React, { useState, useContext, useEffect } from "react";

import axios from "axios";

import GeneralContext from "./GeneralContext";
import { API_BASE_URL } from "../../apiConfig";

import { Tooltip } from "@mui/material";

import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";

import { watchlist as defaultWatchlist } from "../data/data";
import { DoughnutChart } from "./DoughnoutChart";
import { useMarket } from "./MarketContext";

const FALLBACK_SEARCH_CATALOG = [
  { symbol: "JIOFIN", name: "Jio Financial Services Ltd", exchange: "NSE", price: 328.45 },
  { symbol: "ZOMATO", name: "Zomato Ltd", exchange: "NSE", price: 264.8 },
  { symbol: "TATAMOTORS", name: "Tata Motors Ltd", exchange: "NSE", price: 912.6 },
  { symbol: "TATASTEEL", name: "Tata Steel Ltd", exchange: "NSE", price: 154.3 },
  { symbol: "HDFCBANK", name: "HDFC Bank Ltd", exchange: "NSE", price: 1522.35 },
  { symbol: "ICICIBANK", name: "ICICI Bank Ltd", exchange: "NSE", price: 1268.9 },
  { symbol: "SBIN", name: "State Bank of India", exchange: "NSE", price: 814.2 },
  { symbol: "BHARTIARTL", name: "Bharti Airtel Ltd", exchange: "NSE", price: 1592.4 },
  { symbol: "ADANIENT", name: "Adani Enterprises Ltd", exchange: "NSE", price: 2498.0 },
  { symbol: "BAJFINANCE", name: "Bajaj Finance Ltd", exchange: "NSE", price: 6890.5 },
  { symbol: "ITC", name: "ITC Ltd", exchange: "NSE", price: 482.5 },
  { symbol: "AAPL", name: "Apple Inc.", exchange: "NASDAQ", price: 229.8 },
  { symbol: "NVDA", name: "NVIDIA Corporation", exchange: "NASDAQ", price: 138.6 },
  { symbol: "TSLA", name: "Tesla, Inc.", exchange: "NASDAQ", price: 352.2 },
];

const WatchList = () => {
  const { quotes, tickDirections, source, addQuoteSymbol } = useMarket();
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const [customWatchlist, setCustomWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem("finspirax_custom_watchlist");
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });

  const combinedWatchlist = [...customWatchlist, ...defaultWatchlist];

  useEffect(() => {
    const q = searchTerm.trim();
    if (!q) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const { data } = await axios.get(`${API_BASE_URL}/api/market/search`, {
          params: { q },
          timeout: 4500,
        });
        if (data && data.success && Array.isArray(data.results)) {
          setSearchResults(data.results);
          setIsSearching(false);
          return;
        }
      } catch (_) {
        // Fallback to local catalog if backend unavailable
      }
      const qLower = q.toLowerCase();
      setSearchResults(
        FALLBACK_SEARCH_CATALOG.filter(
          (item) =>
            item.symbol.toLowerCase().includes(qLower) ||
            item.name.toLowerCase().includes(qLower)
        )
      );
      setIsSearching(false);
    }, 280);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleAddToWatchlist = (item) => {
    const exists = combinedWatchlist.some((w) => w.name === item.symbol);
    if (!exists) {
      const newEntry = {
        name: item.symbol,
        price: Number(item.price) > 0 ? Number(item.price) : 100.0,
        percent: "+0.00%",
        isDown: false,
      };
      const updatedCustom = [newEntry, ...customWatchlist];
      setCustomWatchlist(updatedCustom);
      localStorage.setItem("finspirax_custom_watchlist", JSON.stringify(updatedCustom));
      addQuoteSymbol(item.symbol, newEntry.price);
    }
    setSearchTerm("");
    setSearchResults([]);
  };

  const liveWatchlist = combinedWatchlist.map((stock) => {
    const live = quotes[stock.name];
    return live
      ? {
          ...stock,
          price: live.price,
          percent: live.percent,
          isDown: live.isDown,
        }
      : stock;
  });

  const filteredWatchlist = liveWatchlist.filter((stock) =>
    stock.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  const labels = filteredWatchlist.map((subArray) => subArray["name"]);

  const data = {
    labels,
    datasets: [
      {
        label: "Price",
        data: filteredWatchlist.map((stock) => stock.price),
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <span className="watchlist-meta">
          <span className="live-badge" title={`Feed source: ${source}`}>
            <span className="live-dot" />
            LIVE ({source === "simulated" ? "SIM" : source.toUpperCase()})
          </span>
          <span className="counts">{filteredWatchlist.length} / 50</span>
        </span>
      </div>

      {searchTerm.trim() && (
        <div className="search-results-box">
          <div className="search-results-header">
            {isSearching ? "Searching market..." : `Market results for "${searchTerm.trim()}"`}
          </div>
          {searchResults.length > 0 ? (
            searchResults.map((item) => {
              const alreadyAdded = combinedWatchlist.some((w) => w.name === item.symbol);
              return (
                <div
                  key={item.symbol}
                  className="search-result-row"
                  onClick={() => !alreadyAdded && handleAddToWatchlist(item)}
                >
                  <div>
                    <span className="search-result-symbol">{item.symbol}</span>
                    <span className="search-result-exchange">{item.exchange}</span>
                    <div className="search-result-name">{item.name}</div>
                  </div>
                  <button
                    type="button"
                    className={`search-add-btn ${alreadyAdded ? "added" : ""}`}
                    disabled={alreadyAdded}
                  >
                    {alreadyAdded ? "Added" : "+ Add"}
                  </button>
                </div>
              );
            })
          ) : (
            !isSearching && (
              <div className="search-result-empty">No matching stocks found</div>
            )
          )}
        </div>
      )}

      <ul className="list">
        {filteredWatchlist.map((stock) => {
          return (
            <WatchListItem
              stock={stock}
              tickDir={tickDirections[stock.name]}
              key={stock.name}
            />
          );
        })}
      </ul>

      <DoughnutChart data={data} />
    </div>
  );
};

export default WatchList;

const WatchListItem = ({ stock, tickDir }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  const handleMouseEnter = (e) => {
    setShowWatchlistActions(true);
  };

  const handleMouseLeave = (e) => {
    setShowWatchlistActions(false);
  };

  return (
    <li
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={tickDir ? `tick-${tickDir}` : ""}
    >
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className={`percent ${stock.isDown ? "down" : "up"}`}>{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="up" />
          )}
          <span className={`price ${stock.isDown ? "down" : "up"}`}>
            {Number(stock.price).toFixed(2)}
          </span>
        </div>
      </div>
      {showWatchlistActions && <WatchListActions uid={stock.name} />}
    </li>
  );
};

const WatchListActions = ({ uid }) => {
  const generalContext = useContext(GeneralContext);

  const handleBuyClick = () => {
    generalContext.openBuyWindow(uid);
  };

  const handleSellClick = () => {
    generalContext.openSellWindow(uid);
  };

  return (
    <span className="actions">
      <span>
        <Tooltip title="Buy (B)" placement="top" arrow onClick={handleBuyClick}>
          <button className="buy">Buy</button>
        </Tooltip>

        <Tooltip title="Sell (S)" placement="top" arrow onClick={handleSellClick}>
          <button className="sell">Sell</button>
        </Tooltip>

        <Tooltip title="Analytics (A)" placement="top" arrow>
          <button className="action">
            <BarChartOutlined className="icon" />
          </button>
        </Tooltip>

        <Tooltip title="More" placement="top" arrow>
          <button className="action">
            <MoreHoriz className="icon" />
          </button>
        </Tooltip>
      </span>
    </span>
  );
};

