/* eslint-disable */
import React, { useState } from "react";
import { Zap, AlertTriangle, ShieldCheck, ArrowRight } from "lucide-react";

export default function DerivativesSection() {
  const [optionType, setOptionType] = useState("CALL"); // CALL vs PUT
  const [positionType, setPositionType] = useState("BUY"); // BUY vs SELL
  const [strikePrice, setStrikePrice] = useState(24500);
  const [premium, setPremium] = useState(180);
  const [spotPrice, setSpotPrice] = useState(24650);

  // Payoff calculations
  const isCall = optionType === "CALL";
  const isBuyer = positionType === "BUY";

  // Intrinsic value
  const intrinsicValue = isCall
    ? Math.max(0, spotPrice - strikePrice)
    : Math.max(0, strikePrice - spotPrice);

  // Breakeven
  const breakeven = isCall ? strikePrice + premium : strikePrice - premium;

  // Net P&L per share
  const buyerPnl = isCall
    ? (spotPrice > strikePrice ? (spotPrice - strikePrice) - premium : -premium)
    : (spotPrice < strikePrice ? (strikePrice - spotPrice) - premium : -premium);

  const netPnl = isBuyer ? buyerPnl : -buyerPnl;

  return (
    <section className="dedicated-section derivatives-section">
      <div className="section-header-row">
        <div>
          <span className="section-eyebrow">LEVEL 10 ADVANCED LAB</span>
          <h2 className="section-main-heading">Options Payoff & Greek Mechanics Lab</h2>
          <p className="section-description">
            Options are powerful non-linear contracts. Understand the asymmetric risk between option buyers and option sellers, calculate breakevens, and master how Theta (time decay) impacts your capital.
          </p>
        </div>
      </div>

      <div className="options-workspace-grid">
        {/* Left: Interactive Controls */}
        <div className="options-controls-card">
          <div className="option-dual-toggles">
            {/* Call vs Put */}
            <div className="toggle-subgroup">
              <label>Option Contract</label>
              <div className="pill-group-row">
                <button
                  className={`opt-pill ${optionType === "CALL" ? "active-call" : ""}`}
                  onClick={() => setOptionType("CALL")}
                >
                  Call Option (CE) — Bullish
                </button>
                <button
                  className={`opt-pill ${optionType === "PUT" ? "active-put" : ""}`}
                  onClick={() => setOptionType("PUT")}
                >
                  Put Option (PE) — Bearish
                </button>
              </div>
            </div>

            {/* Buy vs Sell */}
            <div className="toggle-subgroup">
              <label>Position Mode</label>
              <div className="pill-group-row">
                <button
                  className={`opt-pill ${positionType === "BUY" ? "active-buy" : ""}`}
                  onClick={() => setPositionType("BUY")}
                >
                  Option Buyer (Limited Risk)
                </button>
                <button
                  className={`opt-pill ${positionType === "SELL" ? "active-sell" : ""}`}
                  onClick={() => setPositionType("SELL")}
                >
                  Option Writer / Seller (High Risk)
                </button>
              </div>
            </div>
          </div>

          {/* Sliders */}
          <div className="option-slider-block">
            <div className="slider-header-row">
              <span>Strike Price</span>
              <strong className="slider-val-badge">₹{strikePrice}</strong>
            </div>
            <input
              type="range"
              min="24000"
              max="25000"
              step="50"
              value={strikePrice}
              onChange={(e) => setStrikePrice(parseInt(e.target.value))}
              className="finspirax-range"
            />
          </div>

          <div className="option-slider-block">
            <div className="slider-header-row">
              <span>Option Premium Paid</span>
              <strong className="slider-val-badge">₹{premium}</strong>
            </div>
            <input
              type="range"
              min="20"
              max="600"
              step="10"
              value={premium}
              onChange={(e) => setPremium(parseInt(e.target.value))}
              className="finspirax-range"
            />
          </div>

          <div className="option-slider-block">
            <div className="slider-header-row">
              <span>Underlying Index Spot Price</span>
              <strong className="slider-val-badge">₹{spotPrice}</strong>
            </div>
            <input
              type="range"
              min="23800"
              max="25200"
              step="25"
              value={spotPrice}
              onChange={(e) => setSpotPrice(parseInt(e.target.value))}
              className="finspirax-range"
            />
          </div>

          {/* Warning banner */}
          <div className="option-warning-box">
            <AlertTriangle size={18} className="warning-amber" />
            <div>
              <strong>The 80% Rule on Option Buying:</strong>
              <p>
                8 out of 10 retail option buyers lose money due to <strong>Theta Decay</strong>. The market must move past your breakeven price <em>fast enough</em> to overcome the daily erosion of premium.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Payoff Visualization & Greeks */}
        <div className="options-results-card">
          <div className="payoff-summary-hero">
            <span className="payoff-label">NET PROFIT / LOSS (Per Unit)</span>
            <h3 className={`payoff-pnl ${netPnl >= 0 ? "profit" : "loss"}`}>
              {netPnl >= 0 ? `+₹${netPnl.toFixed(2)}` : `-₹${Math.abs(netPnl).toFixed(2)}`}
            </h3>
            <span className="lot-note">Lot size 25 = ₹{(netPnl * 25).toFixed(2)} Net P&L</span>
          </div>

          <div className="payoff-metrics-grid">
            <div className="payoff-cell">
              <span className="cell-label">Breakeven Point</span>
              <strong className="cell-num">₹{breakeven}</strong>
            </div>
            <div className="payoff-cell">
              <span className="cell-label">Max Risk</span>
              <strong className="cell-num red-text">
                {isBuyer ? `₹${premium} (Capped)` : "Unlimited"}
              </strong>
            </div>
            <div className="payoff-cell">
              <span className="cell-label">Max Reward</span>
              <strong className="cell-num green-text">
                {isBuyer ? "Unlimited" : `₹${premium} (Capped)`}
              </strong>
            </div>
            <div className="payoff-cell">
              <span className="cell-label">Intrinsic Value</span>
              <strong className="cell-num">₹{intrinsicValue}</strong>
            </div>
          </div>

          {/* Greek Overview */}
          <div className="greeks-guide-box">
            <h4>The 4 Essential Option Greeks</h4>
            <div className="greeks-list">
              <div className="greek-row">
                <strong>Delta (Δ):</strong> Measures premium change per ₹1 move in spot price.
              </div>
              <div className="greek-row">
                <strong>Theta (θ):</strong> Daily rate of time value erosion (loss for buyer, gain for seller).
              </div>
              <div className="greek-row">
                <strong>Vega (ν):</strong> Sensitivity of option price to changes in Implied Volatility (IV).
              </div>
              <div className="greek-row">
                <strong>Gamma (Γ):</strong> Rate of acceleration of Delta as market moves.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

