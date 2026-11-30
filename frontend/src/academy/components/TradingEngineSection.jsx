/* eslint-disable */
import React, { useState } from "react";
import confetti from "canvas-confetti";
import { ShieldCheck, Zap, Info, Check, HelpCircle, ArrowRight, ArrowDownUp } from "lucide-react";
import { SIMULATION_STOCKS } from "../data/finspiraxCourseData";

export default function TradingEngineSection({ onTradeComplete }) {
  const [selectedStock, setSelectedStock] = useState(SIMULATION_STOCKS[0]);
  const [productType, setProductType] = useState("CNC"); // CNC vs MIS
  const [orderType, setOrderType] = useState("LIMIT"); // MARKET, LIMIT, SL, GTT
  const [action, setAction] = useState("BUY");
  const [quantity, setQuantity] = useState(15);
  const [limitPrice, setLimitPrice] = useState(selectedStock.ltp);
  const [triggerPrice, setTriggerPrice] = useState(Math.round(selectedStock.ltp * 0.96));
  const [executedOrder, setExecutedOrder] = useState(null);

  const handleStockChange = (stock) => {
    setSelectedStock(stock);
    setLimitPrice(stock.ltp);
    setTriggerPrice(Math.round(stock.ltp * 0.96));
  };

  const tradePrice = orderType === "MARKET" ? selectedStock.ltp : limitPrice;
  const turnover = tradePrice * quantity;

  // Margin required: CNC = 100%, MIS = 20% (5x leverage)
  const marginRequired = productType === "CNC" ? turnover : turnover * 0.2;

  // Finspirax Statutory Taxes & Fees
  const brokerage = productType === "CNC" ? 0 : Math.min(20, turnover * 0.0003);
  const stt = productType === "CNC" ? turnover * 0.001 : (action === "SELL" ? turnover * 0.00025 : 0);
  const exchangeCharge = turnover * 0.0000345;
  const gst = (brokerage + exchangeCharge) * 0.18;
  const stampDuty = action === "BUY" ? turnover * 0.00015 : 0;
  const sebiCharges = turnover * 0.000001;
  const totalCharges = brokerage + stt + exchangeCharge + gst + stampDuty + sebiCharges;

  // Breakeven price per share
  const breakevenPoints = quantity > 0 ? (totalCharges / quantity) : 0;
  const breakevenPrice = action === "BUY" ? tradePrice + breakevenPoints : tradePrice - breakevenPoints;

  const handleExecute = () => {
    const order = {
      stock: selectedStock.symbol,
      action,
      productType,
      orderType,
      quantity,
      price: tradePrice,
      turnover,
      charges: totalCharges.toFixed(2),
      time: new Date().toLocaleTimeString(),
    };
    setExecutedOrder(order);
    confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
    if (onTradeComplete) onTradeComplete(order);
  };

  return (
    <section className="dedicated-section trading-engine-section">
      <div className="section-header-row">
        <div>
          <span className="section-eyebrow">LEVEL 3 & 4 INTERACTIVE LAB</span>
          <h2 className="section-main-heading">Finspirax Order Execution & Brokerage Terminal</h2>
          <p className="section-description">
            Experience how real orders are placed, how margin leverage works, and see the exact itemized breakdown of government taxes (STT, Stamp Duty, GST) before risking real money.
          </p>
        </div>
      </div>

      {/* Stock Watchlist Chips */}
      <div className="terminal-watchlist-row">
        {SIMULATION_STOCKS.map((stock) => (
          <button
            key={stock.symbol}
            className={`terminal-stock-chip ${selectedStock.symbol === stock.symbol ? "active" : ""}`}
            onClick={() => handleStockChange(stock)}
          >
            <span className="chip-sym">{stock.symbol}</span>
            <span className="chip-val">₹{stock.ltp.toFixed(2)}</span>
            <span className={`chip-pct ${stock.change >= 0 ? "bullish" : "bearish"}`}>
              {stock.change >= 0 ? "+" : ""}{stock.change}%
            </span>
          </button>
        ))}
      </div>

      <div className="terminal-workspace-grid">
        {/* Left: Order Pad Form */}
        <div className="order-pad-card">
          <div className="order-action-switch">
            <button
              className={`order-act-btn buy ${action === "BUY" ? "active" : ""}`}
              onClick={() => setAction("BUY")}
            >
              BUY {selectedStock.symbol}
            </button>
            <button
              className={`order-act-btn sell ${action === "SELL" ? "active" : ""}`}
              onClick={() => setAction("SELL")}
            >
              SELL {selectedStock.symbol}
            </button>
          </div>

          {/* Product Code CNC vs MIS */}
          <div className="input-field-block">
            <label className="field-label">
              Product Mode
              <span className="info-chip">
                {productType === "CNC" ? "Delivery (Zero Brokerage)" : "Intraday (5x Leverage)"}
              </span>
            </label>
            <div className="pill-toggle-grid">
              <button
                className={`mode-pill ${productType === "CNC" ? "selected" : ""}`}
                onClick={() => setProductType("CNC")}
              >
                <strong>CNC (Delivery)</strong>
                <small>Long-term holding · 100% upfront</small>
              </button>
              <button
                className={`mode-pill ${productType === "MIS" ? "selected" : ""}`}
                onClick={() => setProductType("MIS")}
              >
                <strong>MIS (Intraday)</strong>
                <small>Auto square-off 3:15 PM · 5x leverage</small>
              </button>
            </div>
          </div>

          {/* Order Types */}
          <div className="input-field-block">
            <label className="field-label">Execution Type</label>
            <div className="order-types-row">
              {["MARKET", "LIMIT", "SL", "GTT"].map((type) => (
                <button
                  key={type}
                  className={`type-btn ${orderType === type ? "active" : ""}`}
                  onClick={() => setOrderType(type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Price */}
          <div className="dual-inputs-grid">
            <div className="input-field-block">
              <label className="field-label">Quantity</label>
              <input
                type="number"
                min="1"
                className="terminal-text-input"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              />
            </div>
            <div className="input-field-block">
              <label className="field-label">Price (₹)</label>
              <input
                type="number"
                step="0.05"
                disabled={orderType === "MARKET"}
                className="terminal-text-input"
                value={orderType === "MARKET" ? selectedStock.ltp : limitPrice}
                onChange={(e) => setLimitPrice(parseFloat(e.target.value) || 0)}
              />
            </div>
          </div>

          {(orderType === "SL" || orderType === "GTT") && (
            <div className="input-field-block">
              <label className="field-label">
                Trigger Price (₹) — {orderType === "GTT" ? "1-Year Cloud Trigger" : "Stop-Loss Trigger"}
              </label>
              <input
                type="number"
                step="0.05"
                className="terminal-text-input"
                value={triggerPrice}
                onChange={(e) => setTriggerPrice(parseFloat(e.target.value) || 0)}
              />
            </div>
          )}

          {/* Margin Status */}
          <div className="margin-status-box">
            <div>
              <span className="margin-tag">Margin Required:</span>
              <strong className="margin-highlight">
                ₹{marginRequired.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
              </strong>
            </div>
            <span className="leverage-indicator">
              {productType === "CNC" ? "1x Capital (No Auto Square-Off)" : "5x Intraday Active"}
            </span>
          </div>

          <button className="btn-3d btn-primary execute-order-btn" onClick={handleExecute}>
            Execute Simulated {action} Order <ArrowRight size={16} />
          </button>
        </div>

        {/* Right: Transparent Cost Breakdown & Breakeven */}
        <div className="cost-breakdown-card">
          <div className="card-top-title">
            <ShieldCheck size={20} className="shield-icon-green" />
            <h3>Complete Statutory Cost Breakdown</h3>
          </div>

          <div className="fees-items-list">
            <div className="fee-item-row">
              <span>Finspirax Brokerage</span>
              <strong className={brokerage === 0 ? "free-badge" : ""}>
                {brokerage === 0 ? "₹0 (FREE Delivery)" : `₹${brokerage.toFixed(2)}`}
              </strong>
            </div>
            <div className="fee-item-row">
              <span>Securities Transaction Tax (STT)</span>
              <span>₹{stt.toFixed(2)}</span>
            </div>
            <div className="fee-item-row">
              <span>Exchange Turnover Fee (NSE/BSE)</span>
              <span>₹{exchangeCharge.toFixed(2)}</span>
            </div>
            <div className="fee-item-row">
              <span>GST (18% on Brokerage + Turnover)</span>
              <span>₹{gst.toFixed(2)}</span>
            </div>
            <div className="fee-item-row">
              <span>Stamp Duty (State Levy)</span>
              <span>₹{stampDuty.toFixed(2)}</span>
            </div>
            <div className="fee-item-row">
              <span>SEBI Turnover Charge</span>
              <span>₹{sebiCharges.toFixed(2)}</span>
            </div>
            <div className="fee-item-row grand-total-row">
              <strong>Total Taxes & Levies</strong>
              <strong className="grand-total-amount">₹{totalCharges.toFixed(2)}</strong>
            </div>
          </div>

          {/* Breakeven Calculator */}
          <div className="breakeven-calculator-card">
            <div className="be-header">
              <Zap size={16} />
              <span>Breakeven Price Target</span>
            </div>
            <div className="be-values-row">
              <h4 className="be-price">₹{breakevenPrice.toFixed(2)}</h4>
              <span className="be-delta">+{breakevenPoints.toFixed(2)} pts move needed</span>
            </div>
            <p className="be-explanation">
              The stock must move {breakevenPoints.toFixed(2)} rupees to cover all government taxes and exchange fees.
            </p>
          </div>

          {/* Educational Callout */}
          <div className="educational-callout-box">
            <Info size={16} className="info-icon-blue" />
            <div>
              <strong>Why CNC vs MIS Matters:</strong>
              <p>
                In <strong>CNC</strong>, you own the asset outright. It is deposited in your Demat account, and Finspirax charges <strong>₹0 brokerage</strong>. In <strong>MIS</strong>, you receive 5x purchasing power, but your position will be automatically squared off at 3:15 PM today by the risk engine.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Execution Confirmation Toast */}
      {executedOrder && (
        <div className="execution-success-toast">
          <div className="toast-check-circle">
            <Check size={20} />
          </div>
          <div>
            <strong>Simulated Order Executed on Finspirax!</strong>
            <p>
              {executedOrder.action} {executedOrder.quantity} shares of {executedOrder.stock} at ₹{executedOrder.price.toFixed(2)} via {executedOrder.productType} ({executedOrder.orderType}). Total statutory fee: ₹{executedOrder.charges}.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

