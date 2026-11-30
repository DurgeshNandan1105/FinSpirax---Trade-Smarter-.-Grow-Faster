/* eslint-disable */
import React, { useState } from "react";
import { Search, Tag, BookOpen } from "lucide-react";

const EXPANDED_GLOSSARY = [
  { term: "CNC (Cash 'N' Carry)", category: "Order Types", def: "A product type used on Finspirax for buying equity shares for long-term delivery holding with 100% upfront capital and zero brokerage." },
  { term: "MIS (Margin Intraday Square-off)", category: "Order Types", def: "Intraday trading product offering up to 5x leverage. Must be squared off before 3:15 PM on the same day." },
  { term: "GTT (Good Till Triggered)", category: "Finspirax Tools", def: "A set-and-forget order valid for up to 1 year that triggers a buy or sell limit order when your target price is reached." },
  { term: "Demat Account", category: "Basics", def: "Electronic depository locker where shares and securities are held safely in your name with CDSL or NSDL." },
  { term: "STT (Securities Transaction Tax)", category: "Charges", def: "Direct tax levied by the Central Government on purchase and sale of securities listed on recognized stock exchanges." },
  { term: "P/E Ratio (Price to Earnings)", category: "Fundamentals", def: "Valuation metric dividing current share price by annual earnings per share. Highlights how expensive a stock is relative to earnings." },
  { term: "P/B Ratio (Price to Book)", category: "Fundamentals", def: "Valuation multiple comparing a firm's market value to its book value (net assets). Especially useful for banking and financial companies." },
  { term: "ROE (Return on Equity)", category: "Fundamentals", def: "Measures profitability generated per rupee of shareholders' equity. Indicates management capital efficiency." },
  { term: "ROCE (Return on Capital Employed)", category: "Fundamentals", def: "Evaluates efficiency across both equity and long-term debt capital. Critical for capital-intensive companies." },
  { term: "Call Option (CE)", category: "Derivatives", def: "A financial contract giving the buyer the right to purchase the underlying asset at the strike price before expiry." },
  { term: "Put Option (PE)", category: "Derivatives", def: "A financial contract giving the buyer the right to sell the underlying asset at the strike price before expiry." },
  { term: "Theta Decay", category: "Derivatives", def: "The daily erosion of an option's premium caused by the passage of time as expiry approaches." },
  { term: "Delta (Δ)", category: "Derivatives", def: "The sensitivity measure of an option's premium to a ₹1 change in the underlying asset's price." },
  { term: "SGB (Sovereign Gold Bond)", category: "Fixed Income", def: "Government securities denominated in grams of gold offering gold capital gains plus 2.5% annual interest tax-free on maturity." },
  { term: "Coin by Finspirax", category: "Finspirax Tools", def: "Platform to invest directly in Zero-Commission Direct Mutual Funds and Government Securities straight to Demat." },
  { term: "Market Depth (Level 2)", category: "Trading", def: "A live table showing the top 5 bids (buyers) and top 5 asks (sellers) with pending order quantities on the exchange." },
  { term: "Slippage", category: "Execution", def: "The difference between your expected execution price and the actual fill price caused by market volatility or low liquidity." },
  { term: "Bid-Ask Spread", category: "Microstructure", def: "The difference between the highest price a buyer is willing to pay and the lowest price a seller is willing to accept." },
  { term: "CAGR", category: "Calculations", def: "Compounded Annual Growth Rate: The mean annual growth rate of an investment over a specified period longer than one year." },
  { term: "XIRR", category: "Calculations", def: "Extended Internal Rate of Return: The annualized return on a series of cash flows occurring at irregular intervals (such as monthly SIPs)." },
  { term: "STCG (Short-Term Capital Gains)", category: "Taxation", def: "Profit from selling equity shares held for less than 12 months, taxed at 20% flat under Indian tax law." },
  { term: "LTCG (Long-Term Capital Gains)", category: "Taxation", def: "Profit from selling equity shares held for more than 12 months, taxed at 12.5% on amounts exceeding ₹1.25 Lakh per year." },
  { term: "Tax-Loss Harvesting", category: "Taxation", def: "Selling loss-making positions before March 31st to book capital losses, offsetting realized capital gains to reduce income tax." },
  { term: "Economic Moat", category: "Fundamentals", def: "A sustainable competitive advantage that allows a business to maintain high returns on capital and defend market share." },
  { term: "DCF (Discounted Cash Flow)", category: "Valuation", def: "A valuation methodology that estimates the intrinsic value of an investment based on its expected future free cash flows discounted to present value." },
  { term: "WACC", category: "Valuation", def: "Weighted Average Cost of Capital: The blended average rate of return a company is expected to pay its equity and debt holders." },
];

export default function GlossarySection() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...new Set(EXPANDED_GLOSSARY.map((g) => g.category))];

  const filtered = EXPANDED_GLOSSARY.filter((item) => {
    const matchesCat = activeCategory === "All" || item.category === activeCategory;
    const q = searchTerm.toLowerCase().trim();
    const matchesQuery =
      !q ||
      item.term.toLowerCase().includes(q) ||
      item.def.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <section className="dedicated-section glossary-section">
      <div className="section-header-row">
        <div>
          <span className="section-eyebrow">DICTIONARY & JARGON BUSTER</span>
          <h2 className="section-main-heading">Market Terminology Dictionary</h2>
          <p className="section-description">
            Never be intimidated by financial jargon again. Search 50+ essential definitions spanning trading orders, valuation metrics, derivatives, and tax compliance.
          </p>
        </div>
      </div>

      <div className="glossary-search-toolbar">
        <div className="glossary-input-wrap">
          <Search size={16} className="search-icon-dim" />
          <input
            type="text"
            placeholder="Search any term (e.g. GTT, CNC, STCG, Delta, P/E)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="glossary-search-field"
          />
        </div>

        <div className="glossary-category-chips">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`glossary-filter-pill ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="glossary-cards-grid">
        {filtered.map((item, idx) => (
          <div key={idx} className="glossary-term-card">
            <div className="term-card-header">
              <h4>{item.term}</h4>
              <span className="term-cat-badge">{item.category}</span>
            </div>
            <p className="term-card-definition">{item.def}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

