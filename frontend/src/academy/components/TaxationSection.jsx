/* eslint-disable */
import React, { useState } from "react";
import { ShieldCheck, AlertCircle, FileText, CheckCircle2, DollarSign } from "lucide-react";

export default function TaxationSection() {
  const [stcgGains, setStcgGains] = useState(60000);
  const [ltcgGains, setLtcgGains] = useState(250000);

  // STCG at 20%
  const stcgTax = stcgGains * 0.20;

  // LTCG: First 1.25 Lakh is tax free, rest at 12.5%
  const taxableLtcg = Math.max(0, ltcgGains - 125000);
  const ltcgTax = taxableLtcg * 0.125;

  const totalTax = stcgTax + ltcgTax;

  return (
    <section className="dedicated-section taxation-section">
      <div className="section-header-row">
        <div>
          <span className="section-eyebrow">LEVEL 11 REGULATORY & TAX HUB</span>
          <h2 className="section-main-heading">Indian Stock Market Taxation & Compliance</h2>
          <p className="section-description">
            Understand how capital gains, intraday trading, and derivatives are taxed under Indian law. Learn the rules, set-off provisions, and how to protect yourself against fraudulent schemes.
          </p>
        </div>
      </div>

      <div className="tax-workspace-grid">
        {/* Interactive Tax Estimator */}
        <div className="tax-calculator-card">
          <h3 className="card-subheading">Equity Capital Gains Calculator</h3>
          <p className="card-sub-description">
            Calculate your tax liability based on the latest Budget 2024 tax framework (STCG @ 20%, LTCG @ 12.5% above ₹1.25L).
          </p>

          <div className="tax-input-group">
            <div className="slider-header-row">
              <span>Short-Term Capital Gains (Held &lt; 12 Months)</span>
              <strong className="slider-val-badge">₹{stcgGains.toLocaleString("en-IN")}</strong>
            </div>
            <input
              type="range"
              min="0"
              max="500000"
              step="5000"
              value={stcgGains}
              onChange={(e) => setStcgGains(parseInt(e.target.value))}
              className="finspirax-range"
            />
            <span className="tax-rate-subtext">Taxed at 20% flat = ₹{stcgTax.toLocaleString("en-IN")}</span>
          </div>

          <div className="tax-input-group">
            <div className="slider-header-row">
              <span>Long-Term Capital Gains (Held &gt; 12 Months)</span>
              <strong className="slider-val-badge">₹{ltcgGains.toLocaleString("en-IN")}</strong>
            </div>
            <input
              type="range"
              min="0"
              max="1000000"
              step="10000"
              value={ltcgGains}
              onChange={(e) => setLtcgGains(parseInt(e.target.value))}
              className="finspirax-range"
            />
            <span className="tax-rate-subtext">
              First ₹1.25L exempt · Remaining ₹{taxableLtcg.toLocaleString("en-IN")} @ 12.5% = ₹{ltcgTax.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="total-tax-summary-box">
            <span>TOTAL ESTIMATED EQUITY TAX</span>
            <h3 className="total-tax-num">₹{totalTax.toLocaleString("en-IN")}</h3>
          </div>
        </div>

        {/* Rules & Categories Grid */}
        <div className="tax-rules-container">
          <div className="tax-rule-card">
            <h4>Equity Delivery (CNC)</h4>
            <p>
              Holding shares for &gt; 12 months qualifies for Long-Term Capital Gains (12.5% above ₹1.25L exemption). Under 12 months is taxed as Short-Term Capital Gains at 20%.
            </p>
          </div>

          <div className="tax-rule-card">
            <h4>Intraday Equity (MIS)</h4>
            <p>
              Treated as <strong>Speculative Business Income</strong>. Taxed as per your personal income tax slab rates (5%, 10%, 20%, 30%). Intraday losses can only offset speculative gains.
            </p>
          </div>

          <div className="tax-rule-card">
            <h4>Futures & Options (F&O)</h4>
            <p>
              Treated as <strong>Non-Speculative Business Income</strong>. You can deduct expenses (brokerage, advisory, software, books). Losses can be carried forward for up to 8 years!
            </p>
          </div>

          <div className="tax-rule-card harvest-card">
            <h4>Tax-Loss Harvesting</h4>
            <p>
              Sell underperforming stocks before March 31st to book losses, offsetting your realized gains and reducing your total tax payout.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

