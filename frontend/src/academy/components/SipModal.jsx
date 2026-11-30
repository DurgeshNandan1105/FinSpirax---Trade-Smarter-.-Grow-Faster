/* eslint-disable */
import React, { useState } from "react";
import { X, TrendingUp, Sparkles, DollarSign, Award, Layers } from "lucide-react";

export default function SipModal({ onClose }) {
  const [monthlyInvestment, setMonthlyInvestment] = useState(10000);
  const [expectedReturn, setExpectedReturn] = useState(13); // 13% Nifty 50 historical CAGR
  const [years, setYears] = useState(15);

  const months = years * 12;
  const monthlyRate = expectedReturn / 12 / 100;
  
  // SIP formula: P * [(1+i)^n - 1] / i * (1+i)
  const maturityValue = Math.round(
    monthlyInvestment *
      ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
      (1 + monthlyRate)
  );

  const totalInvested = monthlyInvestment * months;
  const wealthGained = maturityValue - totalInvested;

  // Compare with 6% Fixed Deposit
  const fdRate = 0.06 / 12;
  const fdMaturity = Math.round(
    monthlyInvestment *
      ((Math.pow(1 + fdRate, months) - 1) / fdRate) *
      (1 + fdRate)
  );
  const extraOverFd = maturityValue - fdMaturity;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card sip-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-badge-row">
            <span className="unit-pill">Finspirax Coin</span>
            <span className="duration-pill">🧮 Compounding Visualizer</span>
            <span className="reward-pill">🍌 +20 FinCoins</span>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <div className="modal-scroll-body">
          <div className="sip-intro">
            <h3>See The Power of Compounding With Finspirax</h3>
            <p>
              Why do smart investors start early? Because compounding turns modest monthly SIP contributions into life-changing multi-crore wealth. Adjust the sliders below!
            </p>
          </div>

          <div className="sip-calc-grid">
            {/* Sliders Panel */}
            <div className="sliders-panel">
              <div className="slider-box">
                <div className="slider-label-row">
                  <span>Monthly Investment</span>
                  <strong className="slider-value">₹{monthlyInvestment.toLocaleString("en-IN")}</strong>
                </div>
                <input
                  type="range"
                  min="500"
                  max="100000"
                  step="500"
                  value={monthlyInvestment}
                  onChange={(e) => setMonthlyInvestment(parseInt(e.target.value))}
                  className="custom-range"
                />
                <div className="slider-scale">
                  <span>₹500</span>
                  <span>₹50,000</span>
                  <span>₹1,00,000</span>
                </div>
              </div>

              <div className="slider-box">
                <div className="slider-label-row">
                  <span>Expected Annual Return (% CAGR)</span>
                  <strong className="slider-value">{expectedReturn}%</strong>
                </div>
                <input
                  type="range"
                  min="6"
                  max="20"
                  step="0.5"
                  value={expectedReturn}
                  onChange={(e) => setExpectedReturn(parseFloat(e.target.value))}
                  className="custom-range"
                />
                <div className="slider-scale">
                  <span>6% (FD)</span>
                  <span>13% (Nifty 50 Index)</span>
                  <span>20% (Aggressive)</span>
                </div>
              </div>

              <div className="slider-box">
                <div className="slider-label-row">
                  <span>Time Horizon (Years)</span>
                  <strong className="slider-value">{years} Years</strong>
                </div>
                <input
                  type="range"
                  min="1"
                  max="35"
                  step="1"
                  value={years}
                  onChange={(e) => setYears(parseInt(e.target.value))}
                  className="custom-range"
                />
                <div className="slider-scale">
                  <span>1 yr</span>
                  <span>15 yrs</span>
                  <span>35 yrs</span>
                </div>
              </div>

              {/* Real World Insight */}
              <div className="fd-comparison-card">
                <div className="fd-title">
                  <TrendingUp size={18} className="growth-icon" />
                  <strong>Finspirax Direct Index vs Bank FD</strong>
                </div>
                <p>
                  At {expectedReturn}% with Finspirax Direct Mutual Funds, you build{" "}
                  <strong>₹{(extraOverFd / 100000).toFixed(2)} Lakhs MORE</strong> than leaving it in a standard 6% bank deposit!
                </p>
              </div>
            </div>

            {/* Results Breakdown */}
            <div className="sip-results-panel">
              <div className="maturity-hero-box">
                <span className="maturity-label">Projected Corpus</span>
                <h2 className="maturity-number">
                  ₹{maturityValue.toLocaleString("en-IN")}
                </h2>
                <div className="crore-estimate">
                  {maturityValue >= 10000000
                    ? `≈ ${(maturityValue / 10000000).toFixed(2)} Crores!`
                    : `≈ ${(maturityValue / 100000).toFixed(2)} Lakhs`}
                </div>
              </div>

              <div className="result-metric-row">
                <div className="metric-box">
                  <span className="metric-title">Total Invested</span>
                  <strong className="invested-num">₹{totalInvested.toLocaleString("en-IN")}</strong>
                </div>
                <div className="metric-box">
                  <span className="metric-title">Wealth Gain (Compound)</span>
                  <strong className="wealth-num">₹{wealthGained.toLocaleString("en-IN")}</strong>
                </div>
              </div>

              {/* Progress Bar of Principal vs Interest */}
              <div className="compounding-split-container">
                <div className="split-labels">
                  <span>Invested: {Math.round((totalInvested / maturityValue) * 100)}%</span>
                  <span>Growth: {Math.round((wealthGained / maturityValue) * 100)}%</span>
                </div>
                <div className="split-bar">
                  <div
                    className="invested-portion"
                    style={{ width: `${(totalInvested / maturityValue) * 100}%` }}
                  />
                  <div
                    className="wealth-portion"
                    style={{ width: `${(wealthGained / maturityValue) * 100}%` }}
                  />
                </div>
              </div>

              {/* Pro Tip */}
              <div className="finspirax-coin-tip">
                <Sparkles size={16} />
                <p>
                  <strong>Finspirax Coin Rule:</strong> With Zero-Commission Direct Mutual Funds, you save 1% in distributor fees annually. Over {years} years, that alone adds hundreds of thousands to your retirement!
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-3d btn-primary" onClick={onClose}>
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

