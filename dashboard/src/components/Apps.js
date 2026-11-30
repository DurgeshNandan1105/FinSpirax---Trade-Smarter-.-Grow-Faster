import React, { useState } from "react";
import { Link } from "react-router-dom";

const finspiraxApps = [
  {
    id: "academy",
    name: "Finspirax Academy",
    badge: "In-House",
    category: "Education",
    icon: "🎓",
    color: "#00d2ff",
    tagline: "Free Market Education & Strategies",
    description:
      "Interactive market roadmaps, trading engine labs, SIP compounding calculators, and certifications to master the markets.",
    type: "external_internal",
    link: "http://localhost:5173",
    stats: "15+ Modules • Free Certificate",
  },
  {
    id: "console",
    name: "Finspirax Console",
    badge: "In-House",
    category: "Analytics",
    icon: "📊",
    color: "#4184f3",
    tagline: "Portfolio Reporting & Tax P&L",
    description:
      "The central analytics dashboard for your trading account. Gain insights into your trades with in-depth tax reports, statements, and visualizations.",
    type: "route",
    route: "/orders",
    stats: "Instant Tax Statements",
  },
  {
    id: "coin",
    name: "Finspirax Coin",
    badge: "In-House",
    category: "Investing",
    icon: "🪙",
    color: "#28a745",
    tagline: "Commission-Free Direct Mutual Funds",
    description:
      "Buy direct mutual funds online with zero distributor commissions, delivered directly into your Demat account with flexible SIP scheduling.",
    type: "route",
    route: "/holdings",
    stats: "₹0 Commission • 2500+ Funds",
  },
  {
    id: "connect",
    name: "Finspirax Connect API",
    badge: "In-House",
    category: "Trading Tools",
    icon: "⚡",
    color: "#6f42c1",
    tagline: "Algorithmic & Developer APIs",
    description:
      "Build powerful algorithmic trading platforms with our lightning-fast HTTP/JSON REST APIs. Place orders, stream ticks, and query market depth.",
    type: "modal",
    stats: "Low Latency • WebSocket Support",
  },
  {
    id: "smallcase",
    name: "Smallcase",
    badge: "Integrated",
    category: "Investing",
    icon: "💼",
    color: "#17a2b8",
    tagline: "Thematic Baskets of Stocks & ETFs",
    description:
      "Modern investment portfolios reflecting themes, ideas, and sectors like EV, Green Energy, FMCG, and IT curated by SEBI-registered professionals.",
    type: "modal",
    stats: "300+ Curated Themes",
  },
  {
    id: "sensibull",
    name: "Sensibull",
    badge: "Integrated",
    category: "Trading Tools",
    icon: "📈",
    color: "#fd7e14",
    tagline: "Options Trading & Strategy Builder",
    description:
      "India's largest options trading platform. Craft custom multi-leg options strategies, analyze open interest, Greeks, and backtest P&L projections.",
    type: "route",
    route: "/positions",
    stats: "Options Chain • FII/DII Data",
  },
  {
    id: "streak",
    name: "Streak",
    badge: "Integrated",
    category: "Trading Tools",
    icon: "🤖",
    color: "#20c997",
    tagline: "Code-Free Algo Strategy Backtesting",
    description:
      "Systematic trading platform that empowers you to create, backtest, and deploy algorithmic trading strategies on technical indicators without coding.",
    type: "modal",
    stats: "100+ Indicators • Live Alerts",
  },
  {
    id: "tijori",
    name: "Tijori Finance",
    badge: "Integrated",
    category: "Research",
    icon: "🔍",
    color: "#e83e8c",
    tagline: "Fundamental Research & Supply Chains",
    description:
      "In-depth company research platform providing revenue segmentations, client dependencies, commodity price exposure, and market share shifts.",
    type: "modal",
    stats: "Granular Financial KPIs",
  },
];

const Apps = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeModalApp, setActiveModalApp] = useState(null);
  const [apiKeyCopied, setApiKeyCopied] = useState(false);
  const [basketInvested, setBasketInvested] = useState(null);

  const categories = ["All", "In-House", "Trading Tools", "Investing", "Research", "Education"];

  const filteredApps = finspiraxApps.filter((app) => {
    const matchesCategory =
      activeCategory === "All" ||
      app.category === activeCategory ||
      (activeCategory === "In-House" && app.badge === "In-House");

    const matchesSearch =
      app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.tagline.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const handleCopyApiKey = () => {
    navigator.clipboard.writeText("fs_live_98a72b0c1e84f59a3");
    setApiKeyCopied(true);
    setTimeout(() => setApiKeyCopied(false), 2000);
  };

  return (
    <div style={{ padding: "20px 40px", maxWidth: "1200px", margin: "0 auto", fontFamily: "inherit" }}>
      {/* Header Banner */}
      <div
        style={{
          background: "linear-gradient(135deg, #00d2ff 0%, #3a7bd5 100%)",
          borderRadius: "12px",
          padding: "36px 32px",
          color: "#ffffff",
          marginBottom: "32px",
          boxShadow: "0 10px 25px rgba(0, 210, 255, 0.2)",
        }}
      >
        <span
          style={{
            backgroundColor: "rgba(255,255,255,0.2)",
            padding: "4px 12px",
            borderRadius: "20px",
            fontSize: "12px",
            fontWeight: "600",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
          }}
        >
          FinSpirax Ecosystem
        </span>
        <h1 style={{ margin: "14px 0 8px 0", fontSize: "28px", fontWeight: "700" }}>
          Products, Apps & Partner Integrations
        </h1>
        <p style={{ margin: 0, fontSize: "15px", opacity: 0.9, maxWidth: "700px", lineHeight: "1.5" }}>
          Everything connects directly into your FinSpirax Demat & Trading account. No third-party websites—enjoy seamless algorithmic tools, thematic baskets, research, and education.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
          marginBottom: "28px",
        }}
      >
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: "8px 16px",
                borderRadius: "20px",
                border: activeCategory === cat ? "1px solid #4184f3" : "1px solid #e0e0e0",
                backgroundColor: activeCategory === cat ? "#4184f3" : "#ffffff",
                color: activeCategory === cat ? "#ffffff" : "#555555",
                fontSize: "13px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div>
          <input
            type="text"
            placeholder="Search products or tools..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: "9px 16px",
              borderRadius: "20px",
              border: "1px solid #d0d7de",
              outline: "none",
              fontSize: "13px",
              width: "240px",
              backgroundColor: "#ffffff",
            }}
          />
        </div>
      </div>

      {/* Grid of Apps */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "24px",
        }}
      >
        {filteredApps.map((app) => (
          <div
            key={app.id}
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              padding: "24px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.03)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
          >
            <div>
              {/* Card Header */}
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "14px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "10px",
                      backgroundColor: `${app.color}15`,
                      color: app.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "24px",
                    }}
                  >
                    {app.icon}
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: "16px", fontWeight: "600", color: "#1f2937" }}>
                      {app.name}
                    </h3>
                    <small style={{ color: "#6b7280", fontSize: "12px" }}>{app.tagline}</small>
                  </div>
                </div>

                <span
                  style={{
                    backgroundColor: app.badge === "In-House" ? "#e6f9ed" : "#e0f2fe",
                    color: app.badge === "In-House" ? "#28a745" : "#0284c7",
                    fontSize: "11px",
                    padding: "3px 8px",
                    borderRadius: "12px",
                    fontWeight: "500",
                  }}
                >
                  {app.badge}
                </span>
              </div>

              {/* Description */}
              <p style={{ color: "#4b5563", fontSize: "13px", lineHeight: "1.5", marginBottom: "16px" }}>
                {app.description}
              </p>
            </div>

            {/* Footer Action - All routes stay internal! */}
            <div style={{ borderTop: "1px solid #f3f4f6", paddingTop: "14px", marginTop: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <small style={{ color: "#9ca3af", fontSize: "11px", fontWeight: "500" }}>
                  {app.stats}
                </small>

                {app.type === "external_internal" ? (
                  <a
                    href={app.link}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "inline-block",
                      padding: "6px 14px",
                      backgroundColor: "#00d2ff",
                      color: "#ffffff",
                      borderRadius: "6px",
                      textDecoration: "none",
                      fontSize: "12px",
                      fontWeight: "600",
                    }}
                  >
                    Open Academy ↗
                  </a>
                ) : app.type === "route" ? (
                  <Link
                    to={app.route}
                    style={{
                      display: "inline-block",
                      padding: "6px 14px",
                      backgroundColor: "#4184f3",
                      color: "#ffffff",
                      borderRadius: "6px",
                      textDecoration: "none",
                      fontSize: "12px",
                      fontWeight: "600",
                    }}
                  >
                    Open Console
                  </Link>
                ) : (
                  <button
                    onClick={() => setActiveModalApp(app.id)}
                    style={{
                      padding: "6px 14px",
                      backgroundColor: "#4184f3",
                      color: "#ffffff",
                      border: "none",
                      borderRadius: "6px",
                      fontSize: "12px",
                      fontWeight: "600",
                      cursor: "pointer",
                    }}
                  >
                    Open App
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* =========================================================================
          INTERNAL FEATURE MODALS (Connect API, Smallcase, Streak, Tijori)
          Zero External Website Navigations!
         ========================================================================= */}
      {activeModalApp && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(15, 23, 42, 0.65)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            padding: "20px",
          }}
          onClick={() => setActiveModalApp(null)}
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "16px",
              maxWidth: "650px",
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              padding: "28px",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              textAlign: "left",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontSize: "28px" }}>
                  {finspiraxApps.find((a) => a.id === activeModalApp)?.icon}
                </span>
                <div>
                  <h2 style={{ margin: 0, fontSize: "20px", fontWeight: "700", color: "#1e293b" }}>
                    {finspiraxApps.find((a) => a.id === activeModalApp)?.name}
                  </h2>
                  <small style={{ color: "#64748b" }}>
                    {finspiraxApps.find((a) => a.id === activeModalApp)?.tagline}
                  </small>
                </div>
              </div>

              <button
                onClick={() => setActiveModalApp(null)}
                style={{
                  background: "#f1f5f9",
                  border: "none",
                  borderRadius: "50%",
                  width: "32px",
                  height: "32px",
                  cursor: "pointer",
                  fontSize: "16px",
                  color: "#64748b",
                }}
              >
                ✕
              </button>
            </div>

            <hr style={{ margin: "16px 0", border: "none", borderTop: "1px solid #f1f5f9" }} />

            {/* MODAL 1: CONNECT API */}
            {activeModalApp === "connect" && (
              <div>
                <p style={{ fontSize: "14px", color: "#475569", lineHeight: "1.6" }}>
                  Connect your trading bots, Python scripts, or Algo models to FinSpirax REST and WebSocket endpoints.
                </p>

                <div style={{ backgroundColor: "#f8fafc", padding: "16px", borderRadius: "10px", border: "1px solid #e2e8f0", marginBottom: "16px" }}>
                  <label style={{ fontSize: "12px", fontWeight: "600", color: "#64748b", display: "block", marginBottom: "6px" }}>
                    YOUR LIVE API KEY
                  </label>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <input
                      type="text"
                      readOnly
                      value="fs_live_98a72b0c1e84f59a3"
                      style={{
                        flex: 1,
                        padding: "8px 12px",
                        backgroundColor: "#ffffff",
                        border: "1px solid #cbd5e1",
                        borderRadius: "6px",
                        fontFamily: "monospace",
                        fontSize: "13px",
                      }}
                    />
                    <button
                      onClick={handleCopyApiKey}
                      style={{
                        padding: "8px 16px",
                        backgroundColor: apiKeyCopied ? "#10b981" : "#4184f3",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        fontWeight: "600",
                        fontSize: "12px",
                        cursor: "pointer",
                      }}
                    >
                      {apiKeyCopied ? "✓ Copied" : "Copy"}
                    </button>
                  </div>
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label style={{ fontSize: "12px", fontWeight: "600", color: "#64748b", display: "block", marginBottom: "6px" }}>
                    CURL ORDER PLACEMENT ENDPOINT
                  </label>
                  <pre
                    style={{
                      backgroundColor: "#0f172a",
                      color: "#38bdf8",
                      padding: "12px",
                      borderRadius: "8px",
                      fontSize: "12px",
                      overflowX: "auto",
                    }}
                  >
{`curl -X POST http://localhost:3002/newOrder \\
  -H "Authorization: Bearer fs_live_98a72b0c1e84f59a3" \\
  -H "Content-Type: application/json" \\
  -d '{"name": "RELIANCE", "qty": 10, "price": 2840.50, "mode": "BUY"}'`}
                  </pre>
                </div>
              </div>
            )}

            {/* MODAL 2: SMALLCASE THEMATIC BASKETS */}
            {activeModalApp === "smallcase" && (
              <div>
                <p style={{ fontSize: "14px", color: "#475569", lineHeight: "1.6" }}>
                  Curated stock & ETF baskets designed around long-term structural themes, ready for 1-click execution into your Demat account:
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "12px" }}>
                  {[
                    { id: "all_weather", name: "All-Weather Investing", cagr: "15.4%", risk: "Low", tags: "Gold + NIFTY + Debt" },
                    { id: "top_100", name: "Top 100 Large Cap Giants", cagr: "19.8%", risk: "Medium", tags: "Reliance, TCS, HDFC" },
                    { id: "green_energy", name: "Electric Mobility & Green Energy", cagr: "24.6%", risk: "High", tags: "Tata Motors, KPIT, Adani" },
                  ].map((b) => (
                    <div
                      key={b.id}
                      style={{
                        padding: "14px",
                        borderRadius: "10px",
                        border: "1px solid #e2e8f0",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        backgroundColor: "#f8fafc",
                      }}
                    >
                      <div>
                        <h4 style={{ margin: 0, fontSize: "14px", fontWeight: "600", color: "#1e293b" }}>{b.name}</h4>
                        <small style={{ color: "#64748b" }}>{b.tags}</small>
                        <div style={{ marginTop: "4px" }}>
                          <span style={{ color: "#10b981", fontWeight: "600", fontSize: "12px", marginRight: "10px" }}>
                            CAGR: {b.cagr}
                          </span>
                          <span style={{ color: "#64748b", fontSize: "11px" }}>Risk: {b.risk}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => setBasketInvested(b.id)}
                        style={{
                          padding: "6px 14px",
                          backgroundColor: basketInvested === b.id ? "#10b981" : "#00d2ff",
                          color: "#ffffff",
                          border: "none",
                          borderRadius: "6px",
                          fontSize: "12px",
                          fontWeight: "600",
                          cursor: "pointer",
                        }}
                      >
                        {basketInvested === b.id ? "✓ Added to Demat" : "Invest in Basket"}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MODAL 3: STREAK ALGO BACKTESTING */}
            {activeModalApp === "streak" && (
              <div>
                <p style={{ fontSize: "14px", color: "#475569", lineHeight: "1.6" }}>
                  Backtest technical indicator trading strategies with zero code on FinSpirax historical market data:
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "12px" }}>
                  {[
                    { name: "Supertrend (7, 3) Trend Rider", winRate: "68%", trades: "142", pnl: "+₹84,200" },
                    { name: "RSI(14) Oversold Mean Reversion", winRate: "72%", trades: "98", pnl: "+₹62,450" },
                    { name: "MACD Histogram Bullish Divergence", winRate: "64%", trades: "115", pnl: "+₹48,900" },
                  ].map((strat, i) => (
                    <div
                      key={i}
                      style={{
                        padding: "12px",
                        borderRadius: "8px",
                        backgroundColor: "#f8fafc",
                        border: "1px solid #e2e8f0",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div>
                        <strong style={{ fontSize: "13px", color: "#1e293b" }}>{strat.name}</strong>
                        <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>
                          Win Rate: <span style={{ color: "#10b981", fontWeight: "600" }}>{strat.winRate}</span> • {strat.trades} Trades
                        </div>
                      </div>

                      <div style={{ textAlign: "right" }}>
                        <span style={{ color: "#10b981", fontWeight: "bold", fontSize: "13px", display: "block" }}>
                          {strat.pnl}
                        </span>
                        <small style={{ color: "#64748b", fontSize: "10px" }}>Simulated P&L</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MODAL 4: TIJORI RESEARCH */}
            {activeModalApp === "tijori" && (
              <div>
                <p style={{ fontSize: "14px", color: "#475569", lineHeight: "1.6" }}>
                  Company supply chain exposures, revenue breakdown, and institutional ownership shifts:
                </p>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "14px" }}>
                  <div style={{ padding: "12px", backgroundColor: "#f8fafc", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                    <small style={{ color: "#64748b", fontSize: "11px" }}>SECTOR LEADER</small>
                    <h5 style={{ margin: "4px 0", fontSize: "15px", color: "#1e293b" }}>Information Technology</h5>
                    <span style={{ fontSize: "12px", color: "#10b981" }}>+12.4% YoY Exports</span>
                  </div>
                  <div style={{ padding: "12px", backgroundColor: "#f8fafc", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                    <small style={{ color: "#64748b", fontSize: "11px" }}>COMMODITY EXPOSURE</small>
                    <h5 style={{ margin: "4px 0", fontSize: "15px", color: "#1e293b" }}>Crude Oil & Energy</h5>
                    <span style={{ fontSize: "12px", color: "#f59e0b" }}>-3.2% Margin Impact</span>
                  </div>
                </div>
              </div>
            )}

            <div style={{ marginTop: "24px", textAlign: "right" }}>
              <button
                onClick={() => setActiveModalApp(null)}
                style={{
                  padding: "8px 20px",
                  backgroundColor: "#4184f3",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "13px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Apps;
