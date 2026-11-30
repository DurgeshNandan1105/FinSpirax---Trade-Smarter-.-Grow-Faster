/* eslint-disable */
import React, { useState } from "react";
import { TrendingUp, Sparkles, Layers, DollarSign, ArrowRight } from "lucide-react";

export default function SipCompoundingSection() {
  const [monthlySip, setMonthlySip] = useState(10000);
  const [returnRate, setReturnRate] = useState(13); // 13% historical Nifty 50
  const [tenureYears, setTenureYears] = useState(15);

  const months = tenureYears * 12;
  const monthlyRate = returnRate / 12 / 100;

  // SIP Future Value formula
  const futureValue = Math.round(
    monthlySip *
      ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
      (1 + monthlyRate)
  );

  const totalInvested = monthlySip * months;
  const wealthGained = futureValue - totalInvested;

  // Fixed deposit comparison at 6%
  const fdMonthlyRate = 0.06 / 12;
  const fdFutureValue = Math.round(
    monthlySip *
      ((Math.pow(1 + fdMonthlyRate, months) - 1) / fdMonthlyRate) *
      (1 + fdMonthlyRate)
  );
  const alphaOverFd = futureValue - fdFutureValue;

  return (
    <section className="dedicated-section sip-compounding-section">
      <div className="section-header-row">
        <div>
          <span className="section-eyebrow">LEVEL 1 & 6 WEALTH LAB</span>
          <h2 className="section-main-heading">Wealth Compounding & Direct SIP Visualizer</h2>
          <p className="section-description">
            Experience why time in the market beats timing the market. See how disciplined monthly contributions into index funds compound exponentially compared to leaving cash in fixed deposits.
          </p>
        </div>
      </div>

      <div className="sip-workspace-grid">
        {/* Controls Card */}
        <div className="sip-controls-card">
          <div className="sip-slider-group">
            <div className="slider-header-row">
              <span className="slider-title">Monthly SIP Investment</span>
              <strong className="slider-val-badge">₹{monthlySip.toLocaleString("en-IN")}</strong>
            </div>
            <input
              type="range"
              min="1000"
              max="150000"
              step="1000"
              value={monthlySip}
              onChange={(e) => setMonthlySip(parseInt(e.target.value))}
              className="finspirax-range"
            />
            <div className="range-bounds-row">
              <span>₹1,000</span>
              <span>₹75,000</span>
              <span>₹1,50,000</span>
            </div>
          </div>

          <div className="sip-slider-group">
            <div className="slider-header-row">
              <span className="slider-title">Expected Annual Return (% CAGR)</span>
              <strong className="slider-val-badge">{returnRate}%</strong>
            </div>
            <input
              type="range"
              min="6"
              max="20"
              step="0.5"
              value={returnRate}
              onChange={(e) => setReturnRate(parseFloat(e.target.value))}
              className="finspirax-range"
            />
            <div className="range-bounds-row">
              <span>6% (Bank FD)</span>
              <span>13% (Nifty 50 Index)</span>
              <span>20% (Aggressive)</span>
            </div>
          </div>

          <div className="sip-slider-group">
            <div className="slider-header-row">
              <span className="slider-title">Investment Horizon</span>
              <strong className="slider-val-badge">{tenureYears} Years</strong>
            </div>
            <input
              type="range"
              min="1"
              max="35"
              step="1"
              value={tenureYears}
              onChange={(e) => setTenureYears(parseInt(e.target.value))}
              className="finspirax-range"
            />
            <div className="range-bounds-row">
              <span>1 Year</span>
              <span>15 Years</span>
              <span>35 Years</span>
            </div>
          </div>

          {/* Comparison Callout */}
          <div className="comparison-banner">
            <TrendingUp size={18} className="trend-green-icon" />
            <div>
              <strong>Finspirax Direct Index vs Bank Fixed Deposit:</strong>
              <p>
                At {returnRate}% with low-cost Direct Index Funds, you generate{" "}
                <span className="green-highlight">₹{(alphaOverFd / 100000).toFixed(2)} Lakhs MORE</span> than keeping your capital in a 6% bank FD!
              </p>
            </div>
          </div>
        </div>

        {/* Results Card */}
        <div className="sip-results-card">
          <div className="projected-corpus-hero">
            <span className="corpus-label">ESTIMATED MATURITY WEALTH</span>
            <h3 className="corpus-number">₹{futureValue.toLocaleString("en-IN")}</h3>
            <div className="corpus-crore-tag">
              {futureValue >= 10000000
                ? `≈ ${(futureValue / 10000000).toFixed(2)} Crores!`
                : `≈ ${(futureValue / 100000).toFixed(2)} Lakhs`}
            </div>
          </div>

          <div className="dual-metrics-row">
            <div className="metric-cell">
              <span className="metric-cell-title">Total Invested</span>
              <strong className="metric-cell-val">₹{totalInvested.toLocaleString("en-IN")}</strong>
            </div>
            <div className="metric-cell">
              <span className="metric-cell-title">Compound Wealth Gained</span>
              <strong className="metric-cell-val green-text">₹{wealthGained.toLocaleString("en-IN")}</strong>
            </div>
          </div>

          {/* Principal vs Interest Visualizer */}
          <div className="split-visualizer-block">
            <div className="split-visualizer-labels">
              <span>Invested: {Math.round((totalInvested / futureValue) * 100)}%</span>
              <span>Compounded Gain: {Math.round((wealthGained / futureValue) * 100)}%</span>
            </div>
            <div className="split-visualizer-bar">
              <div
                className="split-invested"
                style={{ width: `${(totalInvested / futureValue) * 100}%` }}
              />
              <div
                className="split-wealth"
                style={{ width: `${(wealthGained / futureValue) * 100}%` }}
              />
            </div>
          </div>

          {/* Compounding Pro Tip */}
          <div className="compounding-pro-tip">
            <Sparkles size={16} />
            <p>
              <strong>The Power of Stepping Up:</strong> If you increase your SIP by just 10% each year as your salary increases, your final wealth almost doubles without straining your daily lifestyle.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

