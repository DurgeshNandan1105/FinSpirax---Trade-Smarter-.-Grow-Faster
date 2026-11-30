/* eslint-disable */
import React, { useState } from "react";
import { TrendingUp, AlertTriangle, CheckCircle2, Info } from "lucide-react";

const PATTERNS = [
  {
    id: "hammer",
    name: "Hammer",
    sentiment: "Bullish Reversal",
    context: "Appears at the bottom of a downtrend near support",
    visual: "hammer",
    color: "#10b981",
    whatHappened: "Sellers drove prices down aggressively during the session, but buyers stepped in forcefully to push the closing price back near the highs. The long lower shadow shows overwhelming rejection of lower prices.",
    rule: "Enter on confirmation candle closing above hammer high. Place Stop Loss just below the hammer's low wick. Target minimum 1:2 Risk-to-Reward.",
  },
  {
    id: "shooting_star",
    name: "Shooting Star",
    sentiment: "Bearish Reversal",
    context: "Appears at the top of an uptrend near resistance",
    visual: "shooting_star",
    color: "#ef4444",
    whatHappened: "Bulls attempted to push prices to new highs, but sellers overwhelmed them and slammed the price back down to close near the low. The long upper shadow indicates exhaustion of bullish momentum.",
    rule: "Enter short on confirmation below the candle low. Place Stop Loss above the upper shadow. Target prior support zone.",
  },
  {
    id: "bullish_engulfing",
    name: "Bullish Engulfing",
    sentiment: "Strong Bullish Reversal",
    context: "Two-candle reversal pattern at key support",
    visual: "bullish_engulfing",
    color: "#10b981",
    whatHappened: "A small red candle is followed by a tall green candle whose real body completely engulfs the previous red candle's body. Signals that bulls have seized complete control from bears.",
    rule: "Buy on the close of the engulfing green candle or on a slight pullback to its midpoint. Stop Loss below the engulfing candle's low.",
  },
  {
    id: "doji",
    name: "Doji (Indecision)",
    sentiment: "Neutral / Equilibrium",
    context: "Appears during both trends and consolidations",
    visual: "doji",
    color: "#f59e0b",
    whatHappened: "The session opened and closed at virtually the exact same price, despite intraday highs and lows. Neither buyers nor sellers were able to gain an advantage. Often precedes explosive breakouts.",
    rule: "Do not trade a Doji alone. Wait for the subsequent candle to confirm direction: a strong breakout above high confirms bullish continuation.",
  },
];

export default function TechnicalAnalysisSection() {
  const [activePattern, setActivePattern] = useState(PATTERNS[0]);

  return (
    <section className="dedicated-section technical-analysis-section">
      <div className="section-header-row">
        <div>
          <span className="section-eyebrow">LEVEL 7 CHARTING STUDIO</span>
          <h2 className="section-main-heading">Candlestick Patterns & Price Action Lab</h2>
          <p className="section-description">
            Candlesticks are the visual language of market psychology. Learn to decode the battle between bulls and bears, identify true support and resistance, and master high-probability reversals.
          </p>
        </div>
      </div>

      <div className="tech-analysis-workspace">
        {/* Pattern Selector Cards */}
        <div className="pattern-selector-grid">
          {PATTERNS.map((p) => (
            <button
              key={p.id}
              className={`pattern-pill-btn ${activePattern.id === p.id ? "active" : ""}`}
              onClick={() => setActivePattern(p)}
            >
              <div className="pattern-pill-top">
                <strong className="pattern-pill-name">{p.name}</strong>
                <span
                  className="sentiment-pill"
                  style={{
                    backgroundColor: p.sentiment.includes("Bullish") ? "#dcfce7" : p.sentiment.includes("Bearish") ? "#fee2e2" : "#fef3c7",
                    color: p.sentiment.includes("Bullish") ? "#15803d" : p.sentiment.includes("Bearish") ? "#b91c1c" : "#b45309",
                  }}
                >
                  {p.sentiment}
                </span>
              </div>
              <span className="pattern-pill-context">{p.context}</span>
            </button>
          ))}
        </div>

        {/* Interactive Pattern Display */}
        <div className="pattern-detail-display-card">
          <div className="pattern-visual-column">
            <div className="candlestick-render-box">
              {/* SVG Candlestick Graphic */}
              <svg viewBox="0 0 160 220" className="candle-svg">
                {activePattern.visual === "hammer" && (
                  <g>
                    {/* Upper wick */}
                    <line x1="80" y1="35" x2="80" y2="45" stroke="#10b981" strokeWidth="3" />
                    {/* Real body */}
                    <rect x="55" y="45" width="50" height="35" rx="3" fill="#10b981" />
                    {/* Long Lower wick (2x body) */}
                    <line x1="80" y1="80" x2="80" y2="195" stroke="#10b981" strokeWidth="3" />
                    {/* High/Low tags */}
                    <text x="95" y="40" fill="#64748b" fontSize="10">High</text>
                    <text x="110" y="55" fill="#10b981" fontSize="11" fontWeight="bold">Close</text>
                    <text x="110" y="78" fill="#64748b" fontSize="10">Open</text>
                    <text x="95" y="195" fill="#ef4444" fontSize="10">Low (SL)</text>
                  </g>
                )}

                {activePattern.visual === "shooting_star" && (
                  <g>
                    {/* Long Upper wick */}
                    <line x1="80" y1="25" x2="80" y2="140" stroke="#ef4444" strokeWidth="3" />
                    {/* Real body at bottom */}
                    <rect x="55" y="140" width="50" height="35" rx="3" fill="#ef4444" />
                    {/* Small lower wick */}
                    <line x1="80" y1="175" x2="80" y2="185" stroke="#ef4444" strokeWidth="3" />
                    <text x="95" y="30" fill="#ef4444" fontSize="10">High (SL)</text>
                    <text x="110" y="150" fill="#64748b" fontSize="10">Open</text>
                    <text x="110" y="172" fill="#ef4444" fontSize="11" fontWeight="bold">Close</text>
                    <text x="95" y="190" fill="#64748b" fontSize="10">Low</text>
                  </g>
                )}

                {activePattern.visual === "bullish_engulfing" && (
                  <g>
                    {/* Prior Red Candle */}
                    <line x1="50" y1="70" x2="50" y2="150" stroke="#ef4444" strokeWidth="2" />
                    <rect x="36" y="90" width="28" height="40" rx="2" fill="#ef4444" />
                    
                    {/* Tall Green Engulfing Candle */}
                    <line x1="110" y1="40" x2="110" y2="180" stroke="#10b981" strokeWidth="3" />
                    <rect x="88" y="60" width="44" height="100" rx="3" fill="#10b981" />
                  </g>
                )}

                {activePattern.visual === "doji" && (
                  <g>
                    {/* Full length wick */}
                    <line x1="80" y1="30" x2="80" y2="190" stroke="#f59e0b" strokeWidth="3" />
                    {/* Thin cross line representing Open = Close */}
                    <rect x="40" y="108" width="80" height="4" rx="2" fill="#f59e0b" />
                    <text x="95" y="35" fill="#64748b" fontSize="10">High</text>
                    <text x="125" y="112" fill="#f59e0b" fontSize="10" fontWeight="bold">Open ≈ Close</text>
                    <text x="95" y="190" fill="#64748b" fontSize="10">Low</text>
                  </g>
                )}
              </svg>
              <span className="candle-anatomy-caption">Real-Time Anatomy</span>
            </div>
          </div>

          <div className="pattern-info-column">
            <h3 className="pattern-name-heading">{activePattern.name}</h3>
            <span className="pattern-context-tag">Context: {activePattern.context}</span>

            <div className="pattern-explanation-block">
              <h4>What Happened in the Market?</h4>
              <p>{activePattern.whatHappened}</p>
            </div>

            <div className="pattern-rule-block">
              <CheckCircle2 size={18} className="rule-check-icon" />
              <div>
                <strong>Finspirax Execution Rule:</strong>
                <p>{activePattern.rule}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

